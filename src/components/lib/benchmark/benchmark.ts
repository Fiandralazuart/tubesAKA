import {
	binarySearchIterative,
	binarySearchRecursive,
	compareValues,
} from "../algorithms/binarySearch";

export interface BenchmarkResult {
	inputSize: number;
	field: string;
	target: string;
	iterativeTime: number;
	recursiveTime: number;
	iterativeResult: number;
	recursiveResult: number;
}

type SearchFunction = (data: string[], target: string) => number;

const WARMUP_COUNT = 1_000;
const CALIBRATION_COUNT = 500;
const TARGET_BATCH_DURATION_MS = 10;
const MEASUREMENT_ROUNDS = 5;
const MAX_REPETITIONS = 500_000;

/**
 * Menghitung median.
 */
function calculateMedian(values: number[]): number {
	const sorted = [...values].sort((a, b) => a - b);
	const middle = Math.floor(sorted.length / 2);

	if (sorted.length % 2 === 0) {
		return (sorted[middle - 1] + sorted[middle]) / 2;
	}

	return sorted[middle];
}

/**
 * Mengukur waktu rata-rata satu pencarian.
 * Hasil dikembalikan dalam microseconds (µs).
 */
function measureBatch(
	searchFunction: SearchFunction,
	data: string[],
	target: string,
	repetitions: number,
): number {
	const start = performance.now();

	for (let i = 0; i < repetitions; i++) {
		searchFunction(data, target);
	}

	const end = performance.now();

	return ((end - start) * 1000) / repetitions;
}

/**
 * Benchmark satu algoritma.
 */
function benchmarkSearch(
	searchFunction: SearchFunction,
	data: string[],
	target: string,
): number {
	// Warm-up
	for (let i = 0; i < WARMUP_COUNT; i++) {
		searchFunction(data, target);
	}

	// Calibration
	const calibrationStart = performance.now();

	for (let i = 0; i < CALIBRATION_COUNT; i++) {
		searchFunction(data, target);
	}

	const calibrationEnd = performance.now();
	const calibrationTime = calibrationEnd - calibrationStart;

	const estimatedRepetitions =
		calibrationTime > 0
			? Math.ceil(
					(CALIBRATION_COUNT * TARGET_BATCH_DURATION_MS) /
						calibrationTime,
				)
			: CALIBRATION_COUNT;

	const repetitions = Math.max(
		CALIBRATION_COUNT,
		Math.min(estimatedRepetitions, MAX_REPETITIONS),
	);

	// Repeated measurement
	const measurements: number[] = [];

	for (let round = 0; round < MEASUREMENT_ROUNDS; round++) {
		measurements.push(
			measureBatch(searchFunction, data, target, repetitions),
		);
	}

	return calculateMedian(measurements);
}

/**
 * Menjalankan eksperimen Binary Search.
 *
 * Sorting dilakukan sebelum pengukuran,
 * sehingga yang diukur hanya proses pencarian.
 */
export function runExperiment(
	rows: string[][],
	headers: string[],
	field: string,
	inputSize: number,
	target: string,
): BenchmarkResult {
	const columnIndex = headers.indexOf(field);

	if (columnIndex === -1) {
		throw new Error(`Field "${field}" tidak ditemukan.`);
	}

	if (inputSize < 1 || inputSize > rows.length) {
		throw new Error("Input size tidak valid.");
	}

	// Mengambil data sesuai input size
	const selectedRows = rows.slice(0, inputSize);

	// Ekstrak kolom yang akan dicari
	const data = selectedRows
		.map((row) => row[columnIndex])
		.filter((value) => value !== "");

	// Sorting di luar pengukuran
	data.sort((a, b) => compareValues(a, b));

	const iterativeSearch: SearchFunction = (array, value) =>
		binarySearchIterative(array, value, compareValues);

	const recursiveSearch: SearchFunction = (array, value) =>
		binarySearchRecursive(array, value, compareValues);

	// Validasi hasil pencarian
	const iterativeResult = iterativeSearch(data, target);
	const recursiveResult = recursiveSearch(data, target);

	if (iterativeResult !== recursiveResult) {
		throw new Error(
			"Iterative dan Recursive menghasilkan hasil berbeda.",
		);
	}

	// Warm-up dan benchmark
	const iterativeTime = benchmarkSearch(
		iterativeSearch,
		data,
		target,
	);

	const recursiveTime = benchmarkSearch(
		recursiveSearch,
		data,
		target,
	);

	return {
		inputSize,
		field,
		target,
		iterativeTime,
		recursiveTime,
		iterativeResult,
		recursiveResult,
	};
}