export type Comparator<T> = (a: T, b: T) => number;

/**
 * Binary Search Iteratif
 *
 * Best Case    : O(1)
 * Average Case : O(log n)
 * Worst Case   : O(log n)
 * Space        : O(1)
 */
export function binarySearchIterative<T>(
	data: T[],
	target: T,
	compare: Comparator<T>,
): number {
	let low = 0;
	let high = data.length - 1;

	while (low <= high) {
		const mid = Math.floor((low + high) / 2);

		const comparison = compare(data[mid], target);

		if (comparison === 0) {
			return mid;
		}

		if (comparison < 0) {
			low = mid + 1;
		} else {
			high = mid - 1;
		}
	}

	return -1;
}

/**
 * Binary Search Rekursif
 *
 * Best Case    : O(1)
 * Average Case : O(log n)
 * Worst Case   : O(log n)
 * Space        : O(log n) karena call stack
 */
export function binarySearchRecursive<T>(
	data: T[],
	target: T,
	compare: Comparator<T>,
	low: number = 0,
	high: number = data.length - 1,
): number {
	// Base case: area pencarian sudah kosong
	if (low > high) {
		return -1;
	}

	const mid = Math.floor((low + high) / 2);

	const comparison = compare(data[mid], target);

	// Target ditemukan
	if (comparison === 0) {
		return mid;
	}

	// Target berada di bagian kanan
	if (comparison < 0) {
		return binarySearchRecursive(data, target, compare, mid + 1, high);
	}

	// Target berada di bagian kiri
	return binarySearchRecursive(data, target, compare, low, mid - 1);
}

export function compareValues(a: string, b: string): number {
	const numberA = Number(a);
	const numberB = Number(b);

	const isNumeric =
		a.trim() !== "" &&
		b.trim() !== "" &&
		Number.isFinite(numberA) &&
		Number.isFinite(numberB);

	if (isNumeric) {
		if (numberA < numberB) return -1;
		if (numberA > numberB) return 1;
		return 0;
	}

	return a.localeCompare(b, "en", {
		sensitivity: "base",
	});
}
