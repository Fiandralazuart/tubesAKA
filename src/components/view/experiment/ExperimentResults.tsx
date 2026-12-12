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
		<Card className="overflow-hidden border border-black/5">
			{/* Header */}
			<CardHeader className="border-b border-black/5 bg-[#e6e6e6]/55">
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<div className="rounded-[18px] bg-[#466cf3] p-3 text-white">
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

					<Badge className="w-fit border-[#466cf3]/20 bg-[#466cf3]/10 text-[#466cf3] hover:bg-[#466cf3]/10">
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
									<h3 className="text-base font-semibold text-black">
										Performance Summary
									</h3>

									<p className="text-sm text-black/55">
										Comparison based on all recorded
										experiments
									</p>
								</div>

								<Badge className="w-fit border-[#e6e51e]/70 bg-[#e6e51e] text-black hover:bg-[#e6e51e]">
									<CheckCircle2 className="mr-1 h-3.5 w-3.5" />
									{results.length} Experiments Completed
								</Badge>
							</div>

							<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
								{/* Winner */}
								<div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-[#e6e51e] p-5">
									<div className="absolute -right-4 -top-4 opacity-10">
										<Trophy className="h-24 w-24 text-black" />
									</div>

									<div className="relative">
										<div className="mb-3 flex items-center gap-2">
											<div className="rounded-[18px] bg-black p-2 text-[#e6e51e]">
												<Trophy className="h-4 w-4" />
											</div>

											<p className="text-sm font-medium text-black/65">
												Faster Algorithm
											</p>
										</div>

										<h3 className="text-2xl font-bold text-black">
											{fasterAlgorithm}
										</h3>

										<p className="mt-1 text-xs text-black/55">
											Based on average execution time
										</p>
									</div>
								</div>

								{/* Iterative Average */}
								<div className="rounded-[36px] border border-black/5 bg-[#466cf3]/10 p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-[18px] bg-[#466cf3] p-2 text-white">
											<Clock className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-[#466cf3]">
											Iterative Average
										</p>
									</div>

									<h3 className="text-2xl font-bold text-[#466cf3]">
										{iterativeAverage.toFixed(4)}
										<span className="ml-1 text-sm font-medium">
											µs
										</span>
									</h3>

									<p className="mt-1 text-xs text-black/55">
										Won {iterativeWins} out of{" "}
										{results.length} experiments
									</p>
								</div>

								{/* Recursive Average */}
								<div className="rounded-[36px] border border-black/5 bg-[#f34646]/10 p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-[18px] bg-[#f34646] p-2 text-white">
											<Clock className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-[#f34646]">
											Recursive Average
										</p>
									</div>

									<h3 className="text-2xl font-bold text-[#f34646]">
										{recursiveAverage.toFixed(4)}
										<span className="ml-1 text-sm font-medium">
											µs
										</span>
									</h3>

									<p className="mt-1 text-xs text-black/55">
										Won {recursiveWins} out of{" "}
										{results.length} experiments
									</p>
								</div>

								{/* Speed Advantage */}
								<div className="rounded-[36px] border border-black/5 bg-white p-5">
									<div className="mb-3 flex items-center gap-2">
										<div className="rounded-[18px] bg-black p-2 text-[#e6e51e]">
											<Zap className="h-4 w-4" />
										</div>

										<p className="text-sm font-medium text-black/65">
											Speed Advantage
										</p>
									</div>

									<h3 className="text-2xl font-bold text-black">
										{fasterAlgorithm === "Tie"
											? "Equal"
											: `${speedup.toFixed(2)}×`}
									</h3>

									<p className="mt-1 text-xs text-black/55">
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
						<div className="overflow-x-auto rounded-[36px] border border-black/10">
							<table className="w-full min-w-[1100px] text-sm">
								<thead>
									<tr className="border-b bg-[#e6e6e6]/55">
										<th className="p-3 text-left font-semibold text-black/65">
											#
										</th>

										<th className="p-3 text-left font-semibold text-black/65">
											Field
										</th>

										<th className="p-3 text-left font-semibold text-black/65">
											Target
										</th>

										<th className="p-3 text-right font-semibold text-black/65">
											Input Size
										</th>

										<th className="p-3 text-right font-semibold text-[#466cf3]">
											Iterative (µs)
										</th>

										<th className="p-3 text-right font-semibold text-[#f34646]">
											Recursive (µs)
										</th>

										<th className="p-3 text-right font-semibold text-black/65">
											Iterative Index
										</th>

										<th className="p-3 text-right font-semibold text-black/65">
											Recursive Index
										</th>

										<th className="p-3 text-center font-semibold text-black/65">
											Status
										</th>

										<th className="p-3 text-center font-semibold text-black/65">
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
												className="border-b transition-colors duration-200 hover:bg-[#e6e51e]/10"
											>
												{/* Number */}
												<td className="p-3 text-black/35">
													{index + 1}
												</td>

												{/* Field */}
												<td className="p-3 font-medium text-black/70">
													{result.field}
												</td>

												{/* Target */}
												<td className="max-w-[220px] p-3">
													<div
														className="truncate text-black/60"
														title={result.target}
													>
														{result.target}
													</div>
												</td>

												{/* Input Size */}
												<td className="p-3 text-right font-medium text-black/70">
													{result.inputSize.toLocaleString(
														"id-ID",
													)}
												</td>

												{/* Iterative */}
												<td className="p-3 text-right font-mono font-medium text-[#466cf3]">
													{result.iterativeTime.toFixed(
														4,
													)}
												</td>

												{/* Recursive */}
												<td className="p-3 text-right font-mono font-medium text-[#f34646]">
													{result.recursiveTime.toFixed(
														4,
													)}
												</td>

												{/* Iterative Index */}
												<td className="p-3 text-right font-mono text-black/60">
													{result.iterativeResult}
												</td>

												{/* Recursive Index */}
												<td className="p-3 text-right font-mono text-black/60">
													{result.recursiveResult}
												</td>

												{/* Status */}
												<td className="p-3 text-center">
													{isMatch ? (
														<Badge className="border border-[#e6e51e]/70 bg-[#e6e51e] text-black hover:bg-[#e6e51e]">
															<CheckCircle2 className="mr-1 h-3 w-3" />
															MATCH
														</Badge>
													) : (
														<Badge className="border border-[#f34646]/30 bg-[#f34646]/10 text-[#f34646] hover:bg-[#f34646]/10">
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
														className="h-8 w-8 rounded-[30px] text-black/35 transition-colors hover:bg-[#f34646]/10 hover:text-[#f34646]"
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
							<p className="text-xs text-black/55">
								Showing {results.length} recorded experiments
							</p>

							<Button
								variant="outline"
								size="sm"
								onClick={clearResults}
								className="border-[#f34646]/30 text-[#f34646] transition-colors hover:bg-[#f34646]/10 hover:text-[#f34646]"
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
			card: "border-[#466cf3]/20 bg-[#466cf3]/10",
			icon: "bg-[#466cf3] text-white",
			value: "text-[#466cf3]",
		},
		emerald: {
			card: "border-[#e6e51e]/50 bg-[#e6e51e]/20",
			icon: "bg-[#e6e51e] text-black",
			value: "text-black",
		},
		rose: {
			card: "border-[#f34646]/20 bg-[#f34646]/10",
			icon: "bg-[#f34646] text-white",
			value: "text-[#f34646]",
		},
	};

	const style = styles[color];

	return (
		<div
			className={`rounded-[36px] border p-4 transition-all duration-200 hover:-translate-y-0.5 ${style.card}`}
		>
			<div className="flex items-center justify-between">
				<div>
					<p className="text-xs font-medium text-black/55">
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
		<div className="flex flex-col items-center justify-center rounded-[36px] border border-dashed border-black/15 bg-[#e6e6e6]/45 py-16 text-center">
			<div className="mb-4 rounded-[36px] bg-[#e6e51e] p-5">
				<Database className="h-7 w-7 text-black" />
			</div>

			<h3 className="font-semibold text-black">
				No experiment results yet
			</h3>

			<p className="mt-2 max-w-sm text-sm leading-relaxed text-black/55">
				Configure your experiment and run Binary Search to collect
				performance measurements. Your results will appear here.
			</p>

			<div className="mt-5 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs text-black/55">
				<Clock className="h-3.5 w-3.5 text-[#466cf3]" />
				Results will appear here
			</div>
		</div>
	);
}
