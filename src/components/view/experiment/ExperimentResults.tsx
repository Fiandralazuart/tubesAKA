"use client";

import { useMemo, useState } from "react";
import type { ExperimentHistory } from "@/components/hooks/useExperiment";

import type { LucideIcon } from "lucide-react";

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
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

import {
	Trash2,
	Clock,
	CheckCircle2,
	XCircle,
	FlaskConical,
	Trophy,
	Zap,
} from "lucide-react";
import { ExperimentScenario } from "@/components/lib/benchmark/benchmark";

interface ExperimentResultsProps {
	results: ExperimentHistory[];
	removeResult: (id: string) => void;
	clearResults: () => void;
}

const scenarioStyles: Record<ExperimentScenario, string> = {
	Single: "border-gray-200 bg-gray-100 text-gray-600",
	"Best Case": "border-emerald-200 bg-emerald-50 text-emerald-700",
	"Average Case": "border-blue-200 bg-blue-50 text-blue-700",
	"Worst Case": "border-rose-200 bg-rose-50 text-rose-700",
};

const scenarioFilters: (ExperimentScenario | "All")[] = [
	"All",
	"Single",
	"Best Case",
	"Average Case",
	"Worst Case",
];

export default function ExperimentResults({
	results,
	removeResult,
	clearResults,
}: ExperimentResultsProps) {
	const [selectedScenario, setSelectedScenario] = useState<
		ExperimentScenario | "All"
	>("All");

	const filteredResults = useMemo(
		() =>
			selectedScenario === "All"
				? results
				: results.filter(
						(result) => result.scenario === selectedScenario,
					),
		[results, selectedScenario],
	);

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
		<Card className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
			<CardHeader className="border-b border-gray-100 px-5 py-4">
				<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#466cf3] text-white">
							<FlaskConical className="h-5 w-5" />
						</div>

						<div>
							<CardTitle className="text-base font-semibold text-gray-900">
								Experiment Results
							</CardTitle>
							<CardDescription className="mt-1 text-sm text-gray-500">
								Performance measurements and search results for
								each experiment.
							</CardDescription>
						</div>
					</div>

					<Badge
						variant="outline"
						className="w-fit rounded-sm border-[#466cf3]/20 bg-[#466cf3]/10 px-2.5 py-1 text-xs font-medium text-[#466cf3]"
					>
						{results.length} Experiment
						{results.length !== 1 ? "s" : ""}
					</Badge>
				</div>
			</CardHeader>

			<CardContent className="space-y-5 p-4 sm:p-5">
				{results.length === 0 ? (
					<EmptyResults />
				) : (
					<>
						<section className="space-y-3">
							<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
								<div>
									<h3 className="text-base font-semibold text-gray-900">
										Performance Summary
									</h3>
									<p className="text-sm text-gray-500">
										Comparison based on all recorded
										experiments.
									</p>
								</div>

								<Badge className="w-fit rounded-sm border border-[#d6d51a] bg-[#e6e51e] px-2.5 py-1 text-xs font-medium text-black hover:bg-[#e6e51e]">
									<CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
									{results.length} Experiments Completed
								</Badge>
							</div>

							<div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
								<div className="relative overflow-hidden rounded-md border border-[#d6d51a] bg-[#e6e51e] p-4">
									<div className="absolute -right-3 -top-3 opacity-[0.08]">
										<Trophy className="h-20 w-20 text-black" />
									</div>

									<div className="relative">
										<div className="mb-3 flex items-center gap-2">
											<div className="flex h-8 w-8 items-center justify-center rounded-md bg-black text-[#e6e51e]">
												<Trophy className="h-4 w-4" />
											</div>
											<p className="text-sm font-medium text-black/65">
												Faster Algorithm
											</p>
										</div>

										<h3 className="text-2xl font-bold text-black">
											{fasterAlgorithm}
										</h3>
										<p className="mt-1 text-xs text-black/60">
											Based on average execution time
										</p>
									</div>
								</div>

								<MetricCard
									title="Iterative Average"
									value={iterativeAverage.toFixed(4)}
									description={`Won ${iterativeWins} out of ${results.length} experiments`}
									icon={Clock}
									color="blue"
								/>

								<MetricCard
									title="Recursive Average"
									value={recursiveAverage.toFixed(4)}
									description={`Won ${recursiveWins} out of ${results.length} experiments`}
									icon={Clock}
									color="rose"
								/>

								<div className="rounded-md border border-gray-200 bg-white p-4">
									<div className="mb-3 flex items-center gap-2">
										<div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-900 text-[#e6e51e]">
											<Zap className="h-4 w-4" />
										</div>
										<p className="text-sm font-medium text-gray-600">
											Speed Advantage
										</p>
									</div>

									<h3 className="text-2xl font-bold text-gray-900">
										{fasterAlgorithm === "Tie"
											? "Equal"
											: `${speedup.toFixed(2)}×`}
									</h3>

									<p className="mt-1 text-xs text-gray-500">
										{fasterAlgorithm === "Tie"
											? "Both algorithms have similar average performance"
											: `${fasterAlgorithm} is ${fasterPercentage.toFixed(2)}% faster`}
									</p>
								</div>
							</div>
						</section>

						<section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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
						</section>

						<section className="space-y-3">
							<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
								<div>
									<h3 className="text-sm font-semibold text-gray-900">
										Experiment Records
									</h3>
									<p className="text-xs text-gray-500">
										Detailed results for each scenario.
									</p>
								</div>

								<div
									className="flex flex-wrap gap-1.5"
									aria-label="Filter experiment records by scenario"
								>
									{scenarioFilters.map((scenario) => {
										const isSelected =
											selectedScenario === scenario;

										return (
											<Button
												key={scenario}
												type="button"
												size="sm"
												variant="outline"
												aria-pressed={isSelected}
												onClick={() =>
													setSelectedScenario(
														scenario,
													)
												}
												className={`h-8 rounded-md px-2.5 text-xs ${
													isSelected
														? "border-[#466cf3] bg-[#466cf3] text-white hover:bg-[#466cf3] hover:text-white"
														: "border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900"
												}`}
											>
												{scenario}
											</Button>
										);
									})}
								</div>
							</div>

							<div className="overflow-hidden rounded-md border border-gray-200">
								<Table>
									<TableHeader>
										<TableRow className="bg-gray-50 hover:bg-gray-50">
											<TableHead className="w-10 text-xs">
												#
											</TableHead>
											<TableHead className="text-xs">
												Scenario
											</TableHead>
											<TableHead className="text-xs">
												Target
											</TableHead>
											<TableHead className="text-right text-xs">
												Input
											</TableHead>
											<TableHead className="text-right text-xs text-[#466cf3]">
												Iterative (µs)
											</TableHead>
											<TableHead className="text-right text-xs text-[#f34646]">
												Recursive (µs)
											</TableHead>
											<TableHead className="text-right text-xs">
												Index
											</TableHead>
											<TableHead className="text-center text-xs">
												Status
											</TableHead>
											<TableHead className="w-12 text-center text-xs">
												Action
											</TableHead>
										</TableRow>
									</TableHeader>

									<TableBody>
										{filteredResults.map((result, index) => {
											const isMatch =
												result.iterativeResult ===
												result.recursiveResult;

											return (
												<TableRow key={result.id}>
													<TableCell className="text-xs text-gray-400">
														{index + 1}
													</TableCell>

													<TableCell>
														<Badge
															variant="outline"
															className={`whitespace-nowrap rounded-sm px-1.5 py-1 text-[10px] font-semibold ${scenarioStyles[result.scenario]}`}
														>
															{result.scenario}
														</Badge>
													</TableCell>

													<TableCell
														className="max-w-32 truncate text-xs text-gray-600"
														title={result.target}
													>
														{result.target}
													</TableCell>

													<TableCell className="whitespace-nowrap text-right text-xs font-medium">
														{result.inputSize.toLocaleString(
															"id-ID",
														)}
													</TableCell>

													<TableCell className="whitespace-nowrap text-right font-mono text-xs font-medium text-[#466cf3]">
														{result.iterativeTime.toFixed(
															4,
														)}
													</TableCell>

													<TableCell className="whitespace-nowrap text-right font-mono text-xs font-medium text-[#f34646]">
														{result.recursiveTime.toFixed(
															4,
														)}
													</TableCell>

													<TableCell className="whitespace-nowrap text-right font-mono text-xs text-gray-600">
														{result.iterativeResult}
													</TableCell>

													<TableCell className="text-center">
														{isMatch ? (
															<Badge className="rounded-sm border border-[#d6d51a] bg-[#e6e51e] px-1.5 py-1 text-[9px] font-semibold text-black hover:bg-[#e6e51e]">
																MATCH
															</Badge>
														) : (
															<Badge
																variant="outline"
																className="rounded-sm border-red-200 bg-red-50 px-1.5 py-1 text-[9px] font-semibold text-red-600"
															>
																MISMATCH
															</Badge>
														)}
													</TableCell>

													<TableCell className="text-center">
														<Button
															size="icon"
															variant="ghost"
															onClick={() =>
																removeResult(
																	result.id,
																)
															}
															title="Delete experiment"
															aria-label={`Delete experiment ${index + 1}`}
															className="h-7 w-7 rounded-sm text-gray-400 hover:bg-red-50 hover:text-red-600"
														>
															<Trash2 className="h-3.5 w-3.5" />
														</Button>
													</TableCell>
												</TableRow>
											);
										})}

										{filteredResults.length === 0 && (
											<TableRow>
												<TableCell
													colSpan={9}
													className="h-24 text-center text-xs text-gray-500"
												>
													No experiment records match
													the selected scenario.
												</TableCell>
											</TableRow>
										)}
									</TableBody>
								</Table>
							</div>
						</section>

						<div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
							<p className="text-xs text-gray-500">
								Showing {filteredResults.length} of{" "}
								{results.length} recorded experiments
							</p>

							<Button
								variant="outline"
								size="sm"
								onClick={clearResults}
								className="h-9 w-fit rounded-md border-red-200 bg-white px-3 text-xs font-medium text-red-600 hover:bg-red-50 hover:text-red-700"
							>
								<Trash2 className="mr-2 h-3.5 w-3.5" />
								Clear All Results
							</Button>
						</div>
					</>
				)}
			</CardContent>
		</Card>
	);
}

interface MetricCardProps {
	title: string;
	value: string;
	description: string;
	icon: LucideIcon;
	color: "blue" | "rose";
}

function MetricCard({
	title,
	value,
	description,
	icon: Icon,
	color,
}: MetricCardProps) {
	const styles = {
		blue: {
			card: "border-[#466cf3]/15 bg-[#466cf3]/10",
			icon: "bg-[#466cf3] text-white",
			title: "text-[#466cf3]",
			value: "text-[#466cf3]",
		},
		rose: {
			card: "border-[#f34646]/15 bg-[#f34646]/10",
			icon: "bg-[#f34646] text-white",
			title: "text-[#e34646]",
			value: "text-[#e34646]",
		},
	};

	const style = styles[color];

	return (
		<div className={`rounded-md border p-4 ${style.card}`}>
			<div className="mb-3 flex items-center gap-2">
				<div
					className={`flex h-8 w-8 items-center justify-center rounded-md ${style.icon}`}
				>
					<Icon className="h-4 w-4" />
				</div>

				<p className={`text-sm font-medium ${style.title}`}>{title}</p>
			</div>

			<h3 className={`text-2xl font-bold ${style.value}`}>
				{value}
				<span className="ml-1 text-sm font-medium">µs</span>
			</h3>

			<p className="mt-1 text-xs text-gray-500">{description}</p>
		</div>
	);
}

interface SummaryCardProps {
	title: string;
	value: number;
	icon: LucideIcon;
	color: "blue" | "emerald" | "rose";
}

function SummaryCard({ title, value, icon: Icon, color }: SummaryCardProps) {
	const styles = {
		blue: {
			card: "border-[#466cf3]/15 bg-[#466cf3]/5",
			icon: "bg-[#466cf3] text-white",
			value: "text-[#466cf3]",
		},
		emerald: {
			card: "border-emerald-200 bg-emerald-50",
			icon: "bg-emerald-600 text-white",
			value: "text-emerald-700",
		},
		rose: {
			card: "border-rose-200 bg-rose-50",
			icon: "bg-rose-600 text-white",
			value: "text-rose-700",
		},
	};

	const style = styles[color];

	return (
		<div className={`rounded-md border p-4 ${style.card}`}>
			<div className="mb-3 flex items-center gap-2">
				<div
					className={`flex h-8 w-8 items-center justify-center rounded-md ${style.icon}`}
				>
					<Icon className="h-4 w-4" />
				</div>

				<p className="text-sm font-medium text-gray-600">{title}</p>
			</div>

			<h3 className={`text-2xl font-bold ${style.value}`}>{value}</h3>
		</div>
	);
}

function EmptyResults() {
	return (
		<div className="flex flex-col items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-12 text-center">
			<div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-gray-100">
				<FlaskConical className="h-6 w-6 text-gray-400" />
			</div>

			<h3 className="text-sm font-semibold text-gray-900">
				No Experiment Results
			</h3>

			<p className="mt-1 max-w-sm text-xs text-gray-500">
				Run a single experiment or full experiment to see performance
				comparisons here.
			</p>
		</div>
	);
}
