"use client";

import type { ExperimentHistory } from "@/components/hooks/useExperiment";

import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
	Trash2,
	Database,
	Clock,
	CheckCircle2,
	XCircle,
	FlaskConical,
	Trophy,
	Zap,
	TrendingUp,
} from "lucide-react";

interface ExperimentResultsProps {
	results: ExperimentHistory[];
	removeResult: (id: string) => void;
	clearResults: () => void;
}

export default function ExperimentResults({
	results,
	removeResult,
	clearResults,
}: ExperimentResultsProps) {
	const matchCount = results.filter(
		(result) => result.iterativeResult === result.recursiveResult,
	).length;

	const iterativeAverage =
		results.length > 0
			? results.reduce(
					(total, result) => total + result.iterativeTime,
					0,
				) / results.length
			: 0;

	const recursiveAverage =
		results.length > 0
			? results.reduce(
					(total, result) => total + result.recursiveTime,
					0,
				) / results.length
			: 0;

	const iterativeWins = results.filter(
		(result) => result.iterativeTime < result.recursiveTime,
	).length;

	const recursiveWins = results.filter(
		(result) => result.recursiveTime < result.iterativeTime,
	).length;

	const fasterAlgorithm =
		iterativeAverage < recursiveAverage
			? "Iterative"
			: iterativeAverage > recursiveAverage
				? "Recursive"
				: "Tie";

	const fasterAverage =
		fasterAlgorithm === "Iterative" ? iterativeAverage : recursiveAverage;

	const slowerAverage =
		fasterAlgorithm === "Iterative" ? recursiveAverage : iterativeAverage;

	const speedup =
		fasterAlgorithm !== "Tie" && fasterAverage > 0
			? slowerAverage / fasterAverage
			: 1;

	const timeDifference = Math.abs(iterativeAverage - recursiveAverage);

	const fasterPercentage =
		slowerAverage > 0 ? (timeDifference / slowerAverage) * 100 : 0;

	return (
		<Card className="overflow-hidden border-blue-100 shadow-sm">
			{/* Header */}
			<CardHeader className="border-b border-blue-50 bg-gradient-to-r from-blue-50/70 via-white to-violet-50/70">
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
							<FlaskConical className="h-5 w-5" />
						</div>

						<div>
							<CardTitle className="text-lg">
								Experiment Results
							</CardTitle>

							<CardDescription className="mt-1">
								Performance measurements and search results for
								each experiment.
							</CardDescription>
						</div>
					</div>

					<Badge className="w-fit border-blue-200 bg-blue-100 text-blue-700 hover:bg-blue-100">
						{results.length} Experiment
						{results.length !== 1 ? "s" : ""}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-5">
				{results.length === 0 ? (
					<EmptyResults />
				) : (
					<>
						{/* Performance Summary */}
						<div className="space-y-4">
							<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
								<div>
									<h3 className="text-base font-semibold text-slate-800">
										Performance Summary
									</h3>

									<p className="text-sm text-slate-500">
										Comparison based on all recorded
										experiments
									</p>
								</div>

								<Badge className="w-fit border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
									<CheckCircle2 className="mr-1 h-3.5 w-3.5" />
									{results.length} Experiments Completed
								</Badge>
							</div>

							<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
								{/* Winner */}
								<div className="relative overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5">
									<div className="absolute -right-4 -top-4 opacity-10">
										<Trophy className="h-24 w-24 text-emerald-600" />
									</div>

									<div className="relative">
										<div className="mb-3 flex items-center gap-2">
											<div className="rounded-lg bg-emerald-100 p-2 text-emerald-600">
												<Trophy className="h-4 w-4" />
											</div>

											<p className="text-sm font-medium text-emerald-700">
												Faster Algorithm
											</p>
										</div>

										<h3 className="text-2xl font-bold text-emerald-700">
											{fasterAlgorithm}
										</h3>

										<p className="mt-1 text-xs text-slate-500">
											Based on average execution time
										</p>
									</div>
								</div>

								{/* Iterative Average */}
								<div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-lg bg-blue-100 p-2 text-blue-600">
											<Clock className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-blue-700">
											Iterative Average
										</p>
									</div>

									<h3 className="text-2xl font-bold text-blue-700">
										{iterativeAverage.toFixed(4)}
										<span className="ml-1 text-sm font-medium">
											µs
										</span>
									</h3>

									<p className="mt-1 text-xs text-slate-500">
										Won {iterativeWins} out of{" "}
										{results.length} experiments
									</p>
								</div>

								{/* Recursive Average */}
								<div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-lg bg-violet-100 p-2 text-violet-600">
											<Clock className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-violet-700">
											Recursive Average
										</p>
									</div>

									<h3 className="text-2xl font-bold text-violet-700">
										{recursiveAverage.toFixed(4)}
										<span className="ml-1 text-sm font-medium">
											µs
										</span>
									</h3>

									<p className="mt-1 text-xs text-slate-500">
										Won {recursiveWins} out of{" "}
										{results.length} experiments
									</p>
								</div>

								{/* Speed Advantage */}
								<div className="rounded-xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-lg bg-cyan-100 p-2 text-cyan-600">
											<Zap className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-cyan-700">
											Speed Advantage
										</p>
									</div>

									<h3 className="text-2xl font-bold text-cyan-700">
										{fasterAlgorithm === "Tie"
											? "Equal"
											: `${speedup.toFixed(2)}×`}
									</h3>

									<p className="mt-1 text-xs text-slate-500">
										{fasterAlgorithm === "Tie"
											? "Both algorithms have similar average performance"
											: `${fasterAlgorithm} is ${fasterPercentage.toFixed(2)}% faster`}
									</p>
								</div>
							</div>
						</div>
						{/* Summary */}
						<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
							<SummaryCard
								title="Total Experiments"
								value={results.length}
								icon={FlaskConical}
								color="blue"
							/>

							<SummaryCard
								title="Matching Results"
								value={matchCount}
								icon={CheckCircle2}
								color="emerald"
							/>

							<SummaryCard
								title="Mismatched Results"
								value={results.length - matchCount}
								icon={XCircle}
								color="rose"
							/>
						</div>

						{/* Table */}
						<div className="overflow-x-auto rounded-xl border border-slate-200">
							<table className="w-full min-w-[1100px] text-sm">
								<thead>
									<tr className="border-b bg-slate-50">
										<th className="p-3 text-left font-semibold text-slate-600">
											#
										</th>

										<th className="p-3 text-left font-semibold text-slate-600">
											Field
										</th>

										<th className="p-3 text-left font-semibold text-slate-600">
											Target
										</th>

										<th className="p-3 text-right font-semibold text-slate-600">
											Input Size
										</th>

										<th className="p-3 text-right font-semibold text-blue-700">
											Iterative (µs)
										</th>

										<th className="p-3 text-right font-semibold text-violet-700">
											Recursive (µs)
										</th>

										<th className="p-3 text-right font-semibold text-slate-600">
											Iterative Index
										</th>

										<th className="p-3 text-right font-semibold text-slate-600">
											Recursive Index
										</th>

										<th className="p-3 text-center font-semibold text-slate-600">
											Status
										</th>

										<th className="p-3 text-center font-semibold text-slate-600">
											Action
										</th>
									</tr>
								</thead>

								<tbody>
									{results.map((result, index) => {
										const isMatch =
											result.iterativeResult ===
											result.recursiveResult;

										return (
											<tr
												key={result.id}
												className="border-b transition-colors duration-200 hover:bg-blue-50/40"
											>
												{/* Number */}
												<td className="p-3 text-slate-400">
													{index + 1}
												</td>

												{/* Field */}
												<td className="p-3 font-medium text-slate-700">
													{result.field}
												</td>

												{/* Target */}
												<td className="max-w-[220px] p-3">
													<div
														className="truncate text-slate-600"
														title={result.target}
													>
														{result.target}
													</div>
												</td>

												{/* Input Size */}
												<td className="p-3 text-right font-medium text-slate-700">
													{result.inputSize.toLocaleString(
														"id-ID",
													)}
												</td>

												{/* Iterative */}
												<td className="p-3 text-right font-mono font-medium text-blue-700">
													{result.iterativeTime.toFixed(
														4,
													)}
												</td>

												{/* Recursive */}
												<td className="p-3 text-right font-mono font-medium text-violet-700">
													{result.recursiveTime.toFixed(
														4,
													)}
												</td>

												{/* Iterative Index */}
												<td className="p-3 text-right font-mono text-slate-600">
													{result.iterativeResult}
												</td>

												{/* Recursive Index */}
												<td className="p-3 text-right font-mono text-slate-600">
													{result.recursiveResult}
												</td>

												{/* Status */}
												<td className="p-3 text-center">
													{isMatch ? (
														<Badge className="border border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
															<CheckCircle2 className="mr-1 h-3 w-3" />
															MATCH
														</Badge>
													) : (
														<Badge className="border border-rose-200 bg-rose-100 text-rose-700 hover:bg-rose-100">
															<XCircle className="mr-1 h-3 w-3" />
															MISMATCH
														</Badge>
													)}
												</td>

												{/* Action */}
												<td className="p-3 text-center">
													<Button
														size="icon"
														variant="ghost"
														onClick={() =>
															removeResult(
																result.id,
															)
														}
														title="Delete experiment"
														className="h-8 w-8 rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
													>
														<Trash2 className="h-4 w-4" />
													</Button>
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>

						{/* Footer */}
						<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
							<p className="text-xs text-slate-500">
								Showing {results.length} recorded experiments
							</p>

							<Button
								variant="outline"
								size="sm"
								onClick={clearResults}
								className="border-rose-200 text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
							>
								<Trash2 className="mr-2 h-4 w-4" />
								Clear All Results
							</Button>
						</div>
					</>
				)}
			</CardContent>
		</Card>
	);
}

/* =========================================
   SUMMARY CARD
========================================= */

interface SummaryCardProps {
	title: string;
	value: number;
	icon: React.ElementType;
	color: "blue" | "emerald" | "rose";
}

function SummaryCard({ title, value, icon: Icon, color }: SummaryCardProps) {
	const styles = {
		blue: {
			card: "border-blue-100 bg-blue-50/50",
			icon: "bg-blue-100 text-blue-600",
			value: "text-blue-700",
		},
		emerald: {
			card: "border-emerald-100 bg-emerald-50/50",
			icon: "bg-emerald-100 text-emerald-600",
			value: "text-emerald-700",
		},
		rose: {
			card: "border-rose-100 bg-rose-50/50",
			icon: "bg-rose-100 text-rose-600",
			value: "text-rose-700",
		},
	};

	const style = styles[color];

	return (
		<div
			className={`rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${style.card}`}
		>
			<div className="flex items-center justify-between">
				<div>
					<p className="text-xs font-medium text-slate-500">
						{title}
					</p>

					<p className={`mt-2 text-2xl font-bold ${style.value}`}>
						{value.toLocaleString("id-ID")}
					</p>
				</div>

				<div className={`rounded-xl p-3 ${style.icon}`}>
					<Icon className="h-5 w-5" />
				</div>
			</div>
		</div>
	);
}

/* =========================================
   EMPTY STATE
========================================= */

function EmptyResults() {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-blue-200 bg-gradient-to-br from-blue-50/50 via-white to-violet-50/50 py-16 text-center">
			<div className="mb-4 rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 p-5">
				<Database className="h-7 w-7 text-blue-600" />
			</div>

			<h3 className="font-semibold text-slate-800">
				No experiment results yet
			</h3>

			<p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
				Configure your experiment and run Binary Search to collect
				performance measurements. Your results will appear here.
			</p>

			<div className="mt-5 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs text-slate-500 shadow-sm">
				<Clock className="h-3.5 w-3.5 text-blue-500" />
				Results will appear here
			</div>
		</div>
	);
}
