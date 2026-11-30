"use client";

import { useEffect, useMemo, useState } from "react";
import {
	BenchmarkResult,
	runExperiment as executeBenchmark,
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

	const [selectedField, setSelectedField] = useState("");
	const [selectedTarget, setSelectedTarget] = useState("");

	const [inputSize, setInputSize] = useState(1000);

	const [results, setResults] = useState<ExperimentHistory[]>([]);
	const [running, setRunning] = useState(false);

	const [fullExperimentRunning, setFullExperimentRunning] = useState(false);
	const [experimentProgress, setExperimentProgress] = useState(0);

	const [experimentTotal, setExperimentTotal] = useState(0);

	// Load dataset ketika hook pertama kali digunakan
	useEffect(() => {
		async function initializeDataset() {
			try {
				setLoading(true);
				setError(null);

				const dataset = await loadDataset(DATASET_URL);

				setHeaders(dataset.headers);
				setRows(dataset.rows);

				// Field default
				if (dataset.headers.length > 0) {
					setSelectedField(dataset.headers[0]);
				}

				// Input size default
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

	// Nilai unik berdasarkan field dan input size yang dipilih
	const targetOptions = useMemo(() => {
		if (!selectedField || headers.length === 0 || rows.length === 0) {
			return [];
		}

		const columnIndex = headers.indexOf(selectedField);

		if (columnIndex === -1) {
			return [];
		}

		// Ambil hanya data sesuai input size
		const selectedRows = rows.slice(0, inputSize);

		// Ambil nilai field dari data yang digunakan
		const uniqueValues = new Set(
			selectedRows
				.map((row) => row[columnIndex])
				.filter((value) => value !== ""),
		);

		// Urutkan nilai
		return Array.from(uniqueValues).sort((a, b) => {
			const numberA = Number(a);
			const numberB = Number(b);

			const isNumeric =
				a.trim() !== "" &&
				b.trim() !== "" &&
				Number.isFinite(numberA) &&
				Number.isFinite(numberB);

			if (isNumeric) {
				return numberA - numberB;
			}

			return a.localeCompare(b, "en", {
				sensitivity: "base",
			});
		});
	}, [rows, headers, selectedField, inputSize]);

	// Ketika field berubah, pilih target default
	useEffect(() => {
		if (targetOptions.length === 0) {
			setSelectedTarget("");
			return;
		}

		// Pilih nilai tengah dari daftar target
		const middleIndex = Math.floor(targetOptions.length / 2);

		setSelectedTarget(targetOptions[middleIndex]);
	}, [targetOptions]);

	// Menjalankan eksperimen
	function runExperiment() {
		if (!selectedField || !selectedTarget) {
			setError("Field dan target harus dipilih");
			return;
		}

		if (inputSize < 2 || inputSize > rows.length) {
			setError("Input size tidak valid");
			return;
		}

		try {
			setRunning(true);
			setError(null);

			// Jalankan benchmark
			const result = executeBenchmark(
				rows,
				headers,
				selectedField,
				inputSize,
				selectedTarget,
			);

			const history: ExperimentHistory = {
				...result,
				id: crypto.randomUUID(),
				timestamp: new Date(),
			};

			setResults((previousResults) => [...previousResults, history]);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Eksperimen gagal dijalankan",
			);
		} finally {
			setRunning(false);
		}
	}

	async function runFullExperiment() {
		if (!selectedField || rows.length === 0) {
			setError("Dataset atau field belum siap.");
			return;
		}

		const columnIndex = headers.indexOf(selectedField);

		if (columnIndex === -1) {
			setError("Field tidak ditemukan.");
			return;
		}

		const predefinedSizes = [100, 500, 1000, 5000, 10000, 25000, 55500];

		// Sesuaikan dengan ukuran dataset
		const experimentSizes = [
			...new Set(
				predefinedSizes
					.map((size) => Math.min(size, rows.length))
					.filter((size) => size >= 2),
			),
		];

		setExperimentTotal(experimentSizes.length);
		setFullExperimentRunning(true);
		setRunning(true);
		setExperimentProgress(0);
		setError(null);

		try {
			for (let i = 0; i < experimentSizes.length; i++) {
				const currentSize = experimentSizes[i];

				// Ambil data sesuai ukuran eksperimen
				const currentRows = rows.slice(0, currentSize);

				// Ambil nilai unik dari field yang digunakan
				const values = [
					...new Set(
						currentRows
							.map((row) => row[columnIndex])
							.filter((value) => value !== ""),
					),
				].sort((a, b) => compareValues(a, b));

				if (values.length === 0) {
					continue;
				}

				// Pilih target di tengah nilai unik
				// const target = values[Math.floor(values.length / 2)];
				const target = values[values.length - 1];

				setInputSize(currentSize);
				setSelectedTarget(target);

				// Jalankan benchmark
				const result = executeBenchmark(
					rows,
					headers,
					selectedField,
					currentSize,
					target,
				);

				const history: ExperimentHistory = {
					...result,
					id: crypto.randomUUID(),
					timestamp: new Date(),
				};

				// Simpan hasil langsung
				setResults((previousResults) => [...previousResults, history]);

				setExperimentProgress(i + 1);

				// Beri browser kesempatan untuk update UI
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

	// Menghapus seluruh history eksperimen
	function clearResults() {
		setResults([]);
	}

	// Menghapus satu eksperimen
	function removeResult(id: string) {
		setResults((previousResults) =>
			previousResults.filter((result) => result.id !== id),
		);
	}

	// Dataset statistics
	const datasetStats = useMemo(() => {
		return {
			totalRows: rows.length,
			totalColumns: headers.length,
			maxInputSize: rows.length,
		};
	}, [rows, headers]);

	return {
		// Dataset
		headers,
		rows,
		loading,
		error,
		datasetStats,

		// Controls
		selectedField,
		setSelectedField,

		selectedTarget,
		setSelectedTarget,

		targetOptions,

		inputSize,
		setInputSize,

		// Experiment
		results,
		running,
		runExperiment,

		// Full Experiment
		runFullExperiment,
		fullExperimentRunning,
		experimentProgress,
		experimentTotal,

		// History management
		clearResults,
		removeResult,
	};
}
