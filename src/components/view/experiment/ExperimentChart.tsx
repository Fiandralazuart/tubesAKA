"use client";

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

interface ExperimentChartProps {
	results: ExperimentHistory[];
}

export default function ExperimentChart({ results }: ExperimentChartProps) {
	/*
	 * Jika terdapat beberapa eksperimen dengan input size
	 * yang sama, gunakan hasil eksperimen terbaru.
	 */
	const latestResults = new Map<number, ExperimentHistory>();

	for (const result of results) {
		const existing = latestResults.get(result.inputSize);

		if (
			!existing ||
			result.timestamp.getTime() > existing.timestamp.getTime()
		) {
			latestResults.set(result.inputSize, result);
		}
	}

	const chartData = Array.from(latestResults.values())
		.sort((a, b) => a.inputSize - b.inputSize)
		.map((result) => ({
			inputSize: result.inputSize,
			iterative: result.iterativeTime,
			recursive: result.recursiveTime,
		}));

	return (
		<Card className="overflow-hidden border-blue-100 shadow-sm">
			<CardHeader className="border-b border-blue-50 bg-gradient-to-r from-blue-50/70 via-white to-purple-50/70">
				<div className="flex items-center gap-3">
					<div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
						<ChartLine className="h-5 w-5" />
					</div>

					<div>
						<CardTitle className="text-lg">
							Execution Time Comparison
						</CardTitle>

						<CardDescription className="mt-1">
							Compare the execution time of iterative and
							recursive Binary Search.
						</CardDescription>
					</div>
				</div>
			</CardHeader>

			<CardContent className="p-6">
				{chartData.length === 0 ? (
					<div className="flex h-[350px] flex-col items-center justify-center gap-4 text-center">
						<div className="rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-5">
							<ChartLine className="h-8 w-8 text-blue-600" />
						</div>

						<div>
							<h3 className="font-semibold text-slate-800">
								No chart data available
							</h3>

							<p className="mt-1 max-w-sm text-sm text-slate-500">
								Run experiments to generate the comparison chart
								and visualize the performance of both
								algorithms.
							</p>
						</div>
					</div>
				) : (
					<div className="h-[350px] w-full">
						<ResponsiveContainer width="100%" height="100%">
							<LineChart
								data={chartData}
								margin={{
									top: 20,
									right: 20,
									left: 15,
									bottom: 20,
								}}
							>
								<CartesianGrid
									stroke="#E2E8F0"
									strokeDasharray="4 4"
									vertical={false}
								/>

								<XAxis
									dataKey="inputSize"
									type="number"
									domain={["dataMin", "dataMax"]}
									tickFormatter={(value) =>
										Number(value).toLocaleString("id-ID")
									}
									tick={{
										fontSize: 12,
										fill: "#64748B",
									}}
									axisLine={{
										stroke: "#CBD5E1",
									}}
									tickLine={false}
									label={{
										value: "Input Size (n)",
										position: "insideBottom",
										offset: -10,
										fill: "#64748B",
										fontSize: 12,
									}}
								/>

								<YAxis
									tick={{
										fontSize: 12,
										fill: "#64748B",
									}}
									axisLine={false}
									tickLine={false}
									label={{
										value: "Execution Time (µs)",
										angle: -90,
										position: "insideLeft",
										fill: "#64748B",
										fontSize: 12,
									}}
								/>

								<Tooltip
									contentStyle={{
										backgroundColor: "#FFFFFF",
										border: "1px solid #E2E8F0",
										borderRadius: "12px",
										boxShadow:
											"0 4px 12px rgba(15, 23, 42, 0.08)",
										padding: "12px",
									}}
									labelStyle={{
										color: "#1E293B",
										fontWeight: 600,
										marginBottom: "8px",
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
										paddingTop: "20px",
									}}
									formatter={(value) => (
										<span className="text-sm font-medium text-slate-600">
											{value}
										</span>
									)}
								/>

								{/* Iterative */}
								<Line
									type="monotone"
									dataKey="iterative"
									name="Iterative Binary Search"
									stroke="#2563EB"
									strokeWidth={3}
									dot={{
										r: 5,
										fill: "#FFFFFF",
										stroke: "#2563EB",
										strokeWidth: 2.5,
									}}
									activeDot={{
										r: 8,
										fill: "#2563EB",
										stroke: "#FFFFFF",
										strokeWidth: 3,
									}}
								/>

								{/* Recursive */}
								<Line
									type="monotone"
									dataKey="recursive"
									name="Recursive Binary Search"
									stroke="#9333EA"
									strokeWidth={3}
									dot={{
										r: 5,
										fill: "#FFFFFF",
										stroke: "#9333EA",
										strokeWidth: 2.5,
									}}
									activeDot={{
										r: 8,
										fill: "#9333EA",
										stroke: "#FFFFFF",
										strokeWidth: 3,
									}}
								/>
							</LineChart>
						</ResponsiveContainer>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
