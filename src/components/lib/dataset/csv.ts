export type CSVRow = string[];

export interface Dataset {
	headers: string[];
	rows: CSVRow[];
}

export function parseCSV(text: string): string[][] {
	const records: string[][] = [];

	let record: string[] = [];
	let value = "";
	let quoted = false;

	for (let i = 0; i < text.length; i++) {
		const char = text[i];

		if (quoted) {
			if (char === '"' && text[i + 1] === '"') {
				value += '"';
				i++;
			} else if (char === '"') {
				quoted = false;
			} else {
				value += char;
			}
		} else if (char === '"') {
			quoted = true;
		} else if (char === ",") {
			record.push(value);
			value = "";
		} else if (char === "\n") {
			record.push(value.replace(/\r$/, ""));
			records.push(record);

			record = [];
			value = "";
		} else {
			value += char;
		}
	}

	// Memproses baris terakhir
	if (record.length > 0 || value.length > 0) {
		record.push(value.replace(/\r$/, ""));
		records.push(record);
	}

	return records;
}

export async function loadDataset(url: string): Promise<Dataset> {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`Gagal memuat dataset: HTTP ${response.status}`);
	}

	const text = await response.text();
	const parsed = parseCSV(text);

	if (parsed.length === 0) {
		throw new Error("Dataset kosong");
	}

	const headers = parsed.shift() ?? [];

	const rows = parsed.filter((row) => row.length === headers.length);

	return {
		headers,
		rows,
	};
}
