"use client";

import { useEffect, useMemo, useState } from "react";

import {
	BenchmarkResult,
	runExperiment as executeBenchmark,
	runFullExperiment as executeFullBenchmark,
} from "../lib/benchmark/benchmark";

import { loadDataset } from "../lib/dataset/csv";
import { compareValues } from "../lib/algorithms/binarySearch";

const DATASET_URL = "/dataset/healthcare_dataset.csv";

export interface ExperimentHistory extends BenchmarkResult {
	id: string;
	timestamp: Date;
}

export function useExperiment() {
	const [headers, setHeaders] = useState<string[]>([]);
	const [rows, setRows] = useState<string[][]>([]);

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const [selectedField, setSelectedField] = useState("Name");
	const [selectedTarget, setSelectedTarget] = useState("");
	const [inputSize, setInputSize] = useState(1000);

	const [results, setResults] = useState<ExperimentHistory[]>([]);
	const [running, setRunning] = useState(false);

	const [fullExperimentRunning, setFullExperimentRunning] = useState(false);
	const [experimentProgress, setExperimentProgress] = useState(0);
	const [experimentTotal, setExperimentTotal] = useState(0);

	useEffect(() => {
		async function initializeDataset() {
			try {
				setLoading(true);
				setError(null);

				const dataset = await loadDataset(DATASET_URL);

				setHeaders(dataset.headers);
				setRows(dataset.rows);
				setSelectedField("Name");
				setInputSize(Math.min(1000, dataset.rows.length));
			} catch (err) {
				setError(
					err instanceof Error ? err.message : "Gagal memuat dataset",
				);
			} finally {
				setLoading(false);
			}
		}

		initializeDataset();
	}, []);

	const nameColumnIndex = headers.indexOf("Name");

	const targetOptions = useMemo(() => {
		if (nameColumnIndex < 0 || rows.length === 0) {
			return [];
		}

		const uniqueValues = new Set(
			rows
				.slice(0, inputSize)
				.map((row) => row[nameColumnIndex] ?? "")
				.filter((value) => value.trim() !== ""),
		);

		return Array.from(uniqueValues).sort(compareValues);
	}, [rows, nameColumnIndex, inputSize]);

	useEffect(() => {
		if (targetOptions.length === 0) {
			setSelectedTarget("");
			return;
		}

		if (!targetOptions.includes(selectedTarget)) {
			setSelectedTarget(
				targetOptions[Math.floor(targetOptions.length / 2)],
			);
		}
	}, [targetOptions, selectedTarget]);

	function runExperiment() {
		if (running) return;

		if (nameColumnIndex < 0) {
			setError("Kolom Name tidak ditemukan.");
			return;
		}

		if (inputSize < 2 || inputSize > rows.length) {
			setError("Input size tidak valid.");
			return;
		}

		if (!targetOptions.includes(selectedTarget)) {
			setError("Silakan pilih nama yang tersedia.");
			return;
		}

		setError(null);
		setRunning(true);

		try {
			const result = executeBenchmark(
				rows,
				headers,
				"Name",
				inputSize,
				selectedTarget,
			);

			const history: ExperimentHistory = {
				...result,
				id: crypto.randomUUID(),
				timestamp: new Date(),
			};

			setResults((previous) => [...previous, history]);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Eksperimen gagal dijalankan.",
			);
		} finally {
			setRunning(false);
		}
	}

	async function runFullExperiment() {
		if (running || fullExperimentRunning) return;

		if (nameColumnIndex < 0 || rows.length === 0) {
			setError("Dataset atau kolom Name belum tersedia.");
			return;
		}

		const predefinedSizes = [100, 500, 1000, 5000, 10000, 25000, 55500];

		const experimentSizes = [
			...new Set(
				predefinedSizes
					.map((size) => Math.min(size, rows.length))
					.filter((size) => size >= 2),
			),
		];

		if (experimentSizes.length === 0) {
			setError("Dataset tidak memiliki cukup data.");
			return;
		}

		setExperimentTotal(experimentSizes.length);
		setExperimentProgress(0);
		setFullExperimentRunning(true);
		setRunning(true);
		setError(null);

		try {
			for (let i = 0; i < experimentSizes.length; i++) {
				const currentSize = experimentSizes[i];

				setInputSize(currentSize);

				const benchmarkResults = executeFullBenchmark(
					rows,
					headers,
					"Name",
					currentSize,
				);

				const histories: ExperimentHistory[] = benchmarkResults.map(
					(result) => ({
						...result,
						id: crypto.randomUUID(),
						timestamp: new Date(),
					}),
				);

				setResults((previous) => [...previous, ...histories]);
				setExperimentProgress(i + 1);

				await new Promise((resolve) => setTimeout(resolve, 0));
			}
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Full experiment gagal.",
			);
		} finally {
			setFullExperimentRunning(false);
			setRunning(false);
		}
	}

	function clearResults() {
		setResults([]);
	}

	function removeResult(id: string) {
		setResults((previous) => previous.filter((result) => result.id !== id));
	}

	const datasetStats = useMemo(
		() => ({
			totalRows: rows.length,
			totalColumns: headers.length,
			maxInputSize: rows.length,
		}),
		[rows, headers],
	);

	return {
		headers,
		rows,
		loading,
		error,
		datasetStats,

		selectedField: "Name",
		setSelectedField,

		selectedTarget,
		setSelectedTarget,

		targetOptions,

		inputSize,
		setInputSize,

		results,
		running,
		runExperiment,

		runFullExperiment,
		fullExperimentRunning,
		experimentProgress,
		experimentTotal,

		clearResults,
		removeResult,
	};
}
