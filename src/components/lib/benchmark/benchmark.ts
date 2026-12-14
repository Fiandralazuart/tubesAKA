import {
	binarySearchIterative,
	binarySearchRecursive,
	compareValues,
} from "../algorithms/binarySearch";

export type ExperimentScenario =
	| "Single"
	| "Best Case"
	| "Average Case"
	| "Worst Case";

export interface BenchmarkResult {
	inputSize: number;
	field: string;
	target: string;
	scenario: ExperimentScenario;
	iterativeTime: number;
	recursiveTime: number;
	iterativeResult: number;
	recursiveResult: number;
}

type SearchFunction = (data: string[], target: string) => number;

interface TargetInfo {
	target: string;
	comparisons: number;
}

const WARMUP_COUNT = 300;
const CALIBRATION_COUNT = 100;
const TARGET_BATCH_DURATION_MS = 100;
const MEASUREMENT_ROUNDS = 7;
const MAX_REPETITIONS = 100_000;
const MAX_AVERAGE_TARGETS = 101;

const iterativeSearch: SearchFunction = (data, target) =>
	binarySearchIterative(data, target, compareValues);

const recursiveSearch: SearchFunction = (data, target) =>
	binarySearchRecursive(data, target, compareValues);

function calculateMedian(values: number[]): number {
	const sorted = [...values].sort((a, b) => a - b);
	const middle = Math.floor(sorted.length / 2);

	if (sorted.length % 2 === 0) {
		return (sorted[middle - 1] + sorted[middle]) / 2;
	}

	return sorted[middle];
}

function prepareData(
	rows: string[][],
	headers: string[],
	field: string,
	inputSize: number,
): string[] {
	const columnIndex = headers.indexOf(field);

	if (columnIndex === -1) {
		throw new Error(`Field "${field}" tidak ditemukan.`);
	}

	if (inputSize < 2 || inputSize > rows.length) {
		throw new Error("Input size tidak valid.");
	}

	const data = rows
		.slice(0, inputSize)
		.map((row) => row[columnIndex] ?? "")
		.filter((value) => value.trim() !== "");

	data.sort(compareValues);

	if (data.length === 0) {
		throw new Error("Tidak ada data yang dapat diuji.");
	}

	return data;
}

function getUniqueTargets(data: string[]): string[] {
	return [...new Set(data)].sort(compareValues);
}

function countComparisons(data: string[], target: string): number {
	let low = 0;
	let high = data.length - 1;
	let comparisons = 0;

	while (low <= high) {
		const mid = Math.floor((low + high) / 2);
		comparisons++;

		const comparison = compareValues(data[mid], target);

		if (comparison === 0) {
			return comparisons;
		}

		if (comparison < 0) {
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}

	return comparisons;
}

function getTargetInfo(data: string[]): TargetInfo[] {
	return getUniqueTargets(data).map((target) => ({
		target,
		comparisons: countComparisons(data, target),
	}));
}

function selectDistributedTargets(
	targets: string[],
	maxTargets: number,
): string[] {
	if (targets.length <= maxTargets) {
		return targets;
	}

	const selected: string[] = [];

	for (let i = 0; i < maxTargets; i++) {
		const index = Math.round((i * (targets.length - 1)) / (maxTargets - 1));

		selected.push(targets[index]);
	}

	return [...new Set(selected)];
}

function measureBatch(
	searchFunction: SearchFunction,
	data: string[],
	targets: string[],
	repetitions: number,
): number {
	let sink = 0;

	const start = performance.now();

	for (let i = 0; i < repetitions; i++) {
		for (const target of targets) {
			sink += searchFunction(data, target);
		}
	}

	const elapsed = performance.now() - start;

	if (sink === Number.MIN_SAFE_INTEGER) {
		throw new Error("Benchmark measurement failed.");
	}

	return (elapsed * 1000) / (repetitions * targets.length);
}

function calibrateRepetitions(
	searchFunction: SearchFunction,
	data: string[],
	targets: string[],
): number {
	const start = performance.now();

	for (let i = 0; i < CALIBRATION_COUNT; i++) {
		for (const target of targets) {
			searchFunction(data, target);
		}
	}

	const elapsed = performance.now() - start;

	const estimated =
		elapsed > 0
			? Math.ceil(
					(CALIBRATION_COUNT * TARGET_BATCH_DURATION_MS) / elapsed,
				)
			: MAX_REPETITIONS;

	return Math.max(1, Math.min(estimated, MAX_REPETITIONS));
}

function benchmarkBoth(
	data: string[],
	targets: string[],
): {
	iterativeTime: number;
	recursiveTime: number;
} {
	// Warm-up bergantian
	for (let i = 0; i < WARMUP_COUNT; i++) {
		for (const target of targets) {
			iterativeSearch(data, target);
			recursiveSearch(data, target);
		}
	}

	// Calibration
	const iterativeRepetitions = calibrateRepetitions(
		iterativeSearch,
		data,
		targets,
	);

	const recursiveRepetitions = calibrateRepetitions(
		recursiveSearch,
		data,
		targets,
	);

	const iterativeMeasurements: number[] = [];
	const recursiveMeasurements: number[] = [];

	// Measurement berpasangan
	for (let round = 0; round < MEASUREMENT_ROUNDS; round++) {
		if (round % 2 === 0) {
			iterativeMeasurements.push(
				measureBatch(
					iterativeSearch,
					data,
					targets,
					iterativeRepetitions,
				),
			);

			recursiveMeasurements.push(
				measureBatch(
					recursiveSearch,
					data,
					targets,
					recursiveRepetitions,
				),
			);
		} else {
			recursiveMeasurements.push(
				measureBatch(
					recursiveSearch,
					data,
					targets,
					recursiveRepetitions,
				),
			);

			iterativeMeasurements.push(
				measureBatch(
					iterativeSearch,
					data,
					targets,
					iterativeRepetitions,
				),
			);
		}
	}

	return {
		iterativeTime: calculateMedian(iterativeMeasurements),
		recursiveTime: calculateMedian(recursiveMeasurements),
	};
}
function createResult(
	data: string[],
	field: string,
	scenario: ExperimentScenario,
	targets: string[],
): BenchmarkResult {
	if (targets.length === 0) {
		throw new Error(`Target untuk ${scenario} tidak tersedia.`);
	}

	const representativeTarget = targets[Math.floor(targets.length / 2)];

	const iterativeResult = iterativeSearch(data, representativeTarget);
	const recursiveResult = recursiveSearch(data, representativeTarget);

	if (
		iterativeResult === -1 ||
		recursiveResult === -1 ||
		iterativeResult !== recursiveResult
	) {
		throw new Error("Hasil pencarian kedua algoritma tidak sesuai.");
	}

	const { iterativeTime, recursiveTime } = benchmarkBoth(data, targets);

	return {
		inputSize: data.length,
		field,
		target:
			targets.length === 1
				? targets[0]
				: `${targets.length} distributed targets`,
		scenario,
		iterativeTime,
		recursiveTime,
		iterativeResult,
		recursiveResult,
	};
}

export function runExperiment(
	rows: string[][],
	headers: string[],
	field: string,
	inputSize: number,
	target: string,
): BenchmarkResult {
	const data = prepareData(rows, headers, field, inputSize);

	if (!data.includes(target)) {
		throw new Error("Target tidak ditemukan dalam input size ini.");
	}

	return createResult(data, field, "Single", [target]);
}

export function runFullExperiment(
	rows: string[][],
	headers: string[],
	field: string,
	inputSize: number,
): BenchmarkResult[] {
	const data = prepareData(rows, headers, field, inputSize);
	const targetInfo = getTargetInfo(data);

	if (targetInfo.length === 0) {
		throw new Error("Tidak ada target unik yang dapat diuji.");
	}

	const minComparisons = Math.min(
		...targetInfo.map((item) => item.comparisons),
	);

	const maxComparisons = Math.max(
		...targetInfo.map((item) => item.comparisons),
	);

	const bestTargets = targetInfo
		.filter((item) => item.comparisons === minComparisons)
		.map((item) => item.target);

	const worstTargets = targetInfo
		.filter((item) => item.comparisons === maxComparisons)
		.map((item) => item.target);

	const averageTargets = selectDistributedTargets(
		targetInfo.map((item) => item.target),
		MAX_AVERAGE_TARGETS,
	);

	return [
		createResult(data, field, "Best Case", [
			bestTargets[Math.floor(bestTargets.length / 2)],
		]),
		createResult(data, field, "Average Case", averageTargets),
		createResult(data, field, "Worst Case", [
			worstTargets[Math.floor(worstTargets.length / 2)],
		]),
	];
}
