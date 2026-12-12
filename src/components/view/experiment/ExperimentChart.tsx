"use client";

import { useMemo, useState } from "react";
import type { ExperimentHistory } from "@/components/hooks/useExperiment";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import {
	CartesianGrid,
	Legend,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

import { ChartLine } from "lucide-react";
import { ExperimentScenario } from "@/components/lib/benchmark/benchmark";

interface ExperimentChartProps {
	results: ExperimentHistory[];
}

const scenarios: (ExperimentScenario | "All")[] = [
	"All",
	"Single",
	"Best Case",
	"Average Case",
	"Worst Case",
];

export default function ExperimentChart({ results }: ExperimentChartProps) {
	const [selectedScenario, setSelectedScenario] = useState<
		ExperimentScenario | "All"
	>("All");

	const chartData = useMemo(() => {
		const latestResults = new Map<string, ExperimentHistory>();

		for (const result of results) {
			const key = `${result.inputSize}-${result.scenario}`;
			const existing = latestResults.get(key);

			if (
				!existing ||
				result.timestamp.getTime() > existing.timestamp.getTime()
			) {
				latestResults.set(key, result);
			}
		}

		return Array.from(latestResults.values())
			.filter(
				(result) =>
					selectedScenario === "All" ||
					result.scenario === selectedScenario,
			)
			.sort((a, b) => a.inputSize - b.inputSize)
			.map((result) => ({
				inputSize: result.inputSize,
				iterative: result.iterativeTime,
				recursive: result.recursiveTime,
				scenario: result.scenario,
			}));
	}, [results, selectedScenario]);

	return (
		<Card className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
			<CardHeader className="border-b border-gray-100 px-6 py-5">
				<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#466cf3] text-white">
							<ChartLine className="h-5 w-5" />
						</div>

						<div>
							<CardTitle className="text-base font-semibold text-gray-900">
								Execution Time Comparison
							</CardTitle>

							<CardDescription className="mt-1 text-sm text-gray-500">
								Compare the execution time of iterative and
								recursive Binary Search.
							</CardDescription>
						</div>
					</div>

					<div className="flex items-center gap-2">
						<label
							htmlFor="scenario-filter"
							className="whitespace-nowrap text-xs font-medium text-gray-500"
						>
							Scenario
						</label>

						<select
							id="scenario-filter"
							value={selectedScenario}
							onChange={(event) =>
								setSelectedScenario(
									event.target.value as
										| ExperimentScenario
										| "All",
								)
							}
							className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-[#466cf3] focus:ring-2 focus:ring-[#466cf3]/10"
						>
							{scenarios.map((scenario) => (
								<option key={scenario} value={scenario}>
									{scenario}
								</option>
							))}
						</select>
					</div>
				</div>
			</CardHeader>

			<CardContent className="p-5 sm:p-6">
				{chartData.length === 0 ? (
					<div className="flex min-h-[320px] items-center justify-center rounded-lg border border-dashed border-gray-200 bg-gray-50/70 px-5 py-10">
						<div className="flex max-w-sm flex-col items-center text-center">
							<div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f1f2a8] text-gray-900">
								<ChartLine
									className="h-7 w-7"
									strokeWidth={1.8}
								/>
							</div>

							<h3 className="text-sm font-semibold text-gray-900">
								No chart data available
							</h3>

							<p className="mt-2 text-sm leading-relaxed text-gray-500">
								Run an experiment to generate the comparison
								chart for this scenario.
							</p>
						</div>
					</div>
				) : (
					<div className="h-[350px] w-full">
						<ResponsiveContainer width="100%" height="100%">
							<LineChart
								data={chartData}
								margin={{
									top: 15,
									right: 20,
									left: 10,
									bottom: 15,
								}}
							>
								<CartesianGrid
									stroke="#E5E7EB"
									strokeDasharray="4 4"
									vertical={false}
								/>

								<XAxis
									dataKey="inputSize"
									type="number"
									scale="linear"
									domain={["dataMin", "dataMax"]}
									tickFormatter={(value) =>
										Number(value).toLocaleString("id-ID")
									}
									tick={{
										fontSize: 11,
										fill: "#6B7280",
									}}
									axisLine={{ stroke: "#E5E7EB" }}
									tickLine={false}
									label={{
										value: "Input Size (n)",
										position: "insideBottom",
										offset: -8,
										fill: "#6B7280",
										fontSize: 12,
									}}
								/>

								<YAxis
									tick={{
										fontSize: 11,
										fill: "#6B7280",
									}}
									axisLine={false}
									tickLine={false}
									tickFormatter={(value) =>
										Number(value).toFixed(2)
									}
									label={{
										value: "Execution Time (µs)",
										angle: -90,
										position: "insideLeft",
										fill: "#6B7280",
										fontSize: 12,
									}}
								/>

								<Tooltip
									contentStyle={{
										backgroundColor: "#FFFFFF",
										border: "1px solid #E5E7EB",
										borderRadius: "8px",
										boxShadow:
											"0 4px 12px rgba(0, 0, 0, 0.06)",
										padding: "10px 12px",
									}}
									labelStyle={{
										color: "#111827",
										fontWeight: 600,
										marginBottom: "6px",
									}}
									labelFormatter={(value) =>
										`Input Size: ${Number(value).toLocaleString("id-ID")}`
									}
									formatter={(value, name) => [
										`${Number(value).toFixed(4)} µs`,
										name === "iterative"
											? "Iterative Binary Search"
											: "Recursive Binary Search",
									]}
								/>

								<Legend
									verticalAlign="bottom"
									wrapperStyle={{
										paddingTop: "15px",
									}}
									formatter={(value) => (
										<span className="text-xs font-medium text-gray-600">
											{value}
										</span>
									)}
								/>

								<Line
									type="monotone"
									dataKey="iterative"
									name="Iterative Binary Search"
									stroke="#466CF3"
									strokeWidth={2.5}
									dot={{
										r: 4,
										fill: "#FFFFFF",
										stroke: "#466CF3",
										strokeWidth: 2,
									}}
									activeDot={{
										r: 6,
										fill: "#466CF3",
										stroke: "#FFFFFF",
										strokeWidth: 2,
									}}
								/>

								<Line
									type="monotone"
									dataKey="recursive"
									name="Recursive Binary Search"
									stroke="#F34646"
									strokeWidth={2.5}
									dot={{
										r: 4,
										fill: "#FFFFFF",
										stroke: "#F34646",
										strokeWidth: 2,
									}}
									activeDot={{
										r: 6,
										fill: "#F34646",
										stroke: "#FFFFFF",
										strokeWidth: 2,
									}}
								/>
							</LineChart>
						</ResponsiveContainer>
					</div>
				)}

				{chartData.length > 0 && (
					<p className="mt-3 text-xs text-gray-400">
						Showing {chartData.length} data points
						{selectedScenario !== "All" &&
							` for ${selectedScenario}`}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
