"use client";

import { useMemo, useState } from "react";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

import {
	Play,
	FlaskConical,
	Trash2,
	Loader2,
	Settings2,
	Search,
	X,
} from "lucide-react";

interface ExperimentConfigProps {
	headers: string[];

	selectedField: string;
	setSelectedField: (field: string) => void;

	selectedTarget: string;
	setSelectedTarget: (target: string) => void;

	targetOptions: string[];

	inputSize: number;
	setInputSize: (size: number) => void;

	maxInputSize: number;

	running: boolean;
	fullExperimentRunning: boolean;

	runExperiment: () => void;
	runFullExperiment: () => void;
	clearResults: () => void;

	loading?: boolean;
}

export default function ExperimentConfig({
	headers,
	selectedField,
	setSelectedField,
	selectedTarget,
	setSelectedTarget,
	targetOptions,
	inputSize,
	setInputSize,
	maxInputSize,
	running,
	fullExperimentRunning,
	runExperiment,
	runFullExperiment,
	clearResults,
	loading = false,
}: ExperimentConfigProps) {
	const [targetQuery, setTargetQuery] = useState("");
	const [targetListOpen, setTargetListOpen] = useState(false);

	const filteredTargets = useMemo(() => {
		const normalizedQuery = targetQuery.trim().toLowerCase();

		return targetOptions
			.filter((target) =>
				target.toLowerCase().includes(normalizedQuery),
			)
			.slice(0, 50);
	}, [targetOptions, targetQuery]);

	const targetIsValid = targetOptions.includes(selectedTarget);

	return (
		<Card className="overflow-hidden border border-black/5 bg-white">
			<CardHeader>
				<div className="flex items-center gap-3">
					{/* Configuration Icon */}
					<div className="rounded-[18px] bg-[#e6e51e] p-3 text-black">
						<Settings2 className="h-5 w-5" />
					</div>

					<div>
						<CardTitle className="text-xl text-black">
							Experiment Configuration
						</CardTitle>

						<CardDescription className="mt-1 text-black/55">
							Configure the parameters for your Binary Search
							experiment.
						</CardDescription>
					</div>
				</div>
			</CardHeader>

			<CardContent className="space-y-6">
				{/* Configuration Inputs */}
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
					{/* Search Field */}
					<div className="space-y-2 lg:col-start-1 lg:row-start-1">
						<Label
							htmlFor="search-field"
							className="text-sm font-medium text-black/70"
						>
							Search Field
						</Label>

						<Select
							value={selectedField}
							onValueChange={(value) => {
								if (value !== null) {
									setSelectedField(value);
									setTargetQuery("");
								}
							}}
							disabled={loading || running}
						>
							<SelectTrigger
								id="search-field"
								className="h-11 w-full rounded-[30px] border-black/15 bg-white transition-all hover:border-[#466cf3] focus:ring-2 focus:ring-[#466cf3]/20 focus:ring-offset-0"
							>
								<SelectValue placeholder="Select column to search" />
							</SelectTrigger>

							<SelectContent className="max-h-72">
								{headers.map((header) => (
									<SelectItem
										key={header}
										value={header}
										className="cursor-pointer data-highlighted:bg-[#466cf3]/10 data-highlighted:text-[#466cf3]"
									>
										{header}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{/* Target Value */}
					<div className="space-y-2 lg:col-span-2 lg:row-start-2">
						<Label
							htmlFor="target-value"
							className="text-sm font-medium text-black/70"
						>
							Target Value
						</Label>

						<div className="grid gap-4 md:grid-cols-[340px_minmax(0,1fr)]">
							<div className="relative">
								<Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/35" />

								<Input
									id="target-value"
									value={
										targetQuery.length > 0
											? targetQuery
											: selectedTarget
									}
									placeholder="Type a name to search"
									disabled={
										loading ||
										running ||
										targetOptions.length === 0
									}
									autoComplete="off"
									aria-expanded={targetListOpen}
									aria-controls="target-value-options"
									onFocus={() => setTargetListOpen(true)}
									onBlur={() => setTargetListOpen(false)}
									onKeyDown={(event) => {
										if (
											event.key === "Enter" &&
											filteredTargets.length > 0
										) {
											event.preventDefault();
											setTargetQuery(filteredTargets[0]);
											setSelectedTarget(filteredTargets[0]);
											setTargetListOpen(false);
										}

										if (event.key === "Escape") {
											setTargetListOpen(false);
										}
									}}
									onChange={(event) => {
										const value = event.target.value;

										setTargetQuery(value);
										setSelectedTarget(value);
										setTargetListOpen(true);
									}}
									className="h-11 rounded-[30px] border-black/15 bg-white pl-10 pr-10 transition-all hover:border-[#f34646] focus-visible:ring-2 focus-visible:ring-[#f34646]/20 focus-visible:ring-offset-0"
								/>

								{targetQuery.length > 0 && (
									<button
										type="button"
										aria-label="Clear target search"
										onMouseDown={(event) =>
											event.preventDefault()
										}
										onClick={() => {
											setTargetQuery("");
											setSelectedTarget("");
											setTargetListOpen(true);
										}}
										className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-black/40 transition-colors hover:bg-black/5 hover:text-black"
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</div>

							{targetListOpen && (
								<div
									id="target-value-options"
									role="listbox"
									className="max-h-72 w-full overflow-y-auto rounded-[24px] border border-black/10 bg-white p-2 shadow-sm"
								>
									{filteredTargets.length > 0 ? (
										filteredTargets.map((target) => (
											<button
												key={target}
												type="button"
												role="option"
												style={{
													color:
														target === selectedTarget
															? "#f34646"
															: "#374151",
													WebkitTextFillColor:
														target === selectedTarget
															? "#f34646"
															: "#374151",
													forcedColorAdjust: "none",
												}}
												aria-selected={
													target === selectedTarget
												}
												onMouseDown={(event) =>
													event.preventDefault()
												}
												onKeyDown={(event) => {
													if (
														event.key === "Enter" ||
														event.key === " "
													) {
														event.preventDefault();
														setTargetQuery(target);
														setSelectedTarget(target);
														setTargetListOpen(false);
													}
												}}
												onClick={() => {
													setTargetQuery(target);
													setSelectedTarget(target);
													setTargetListOpen(false);
												}}
												className={`w-full rounded-[16px] px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#f34646]/10 hover:text-[#f34646] ${
													target === selectedTarget
														? "bg-[#f34646]/10"
														: ""
												}`}
											>
												<span
													className={
														target === selectedTarget
															? "target-option-text target-option-text--selected"
															: "target-option-text"
													}
													style={{
														color:
															target === selectedTarget
																? "#f34646"
																: "#374151",
														WebkitTextFillColor:
															target === selectedTarget
																? "#f34646"
																: "#374151",
														forcedColorAdjust: "none",
														opacity: 1,
														visibility: "visible",
														textShadow:
															target === selectedTarget
																? "0 0 0 #f34646"
																: "0 0 0 #374151",
													}}
												>
													{target}
												</span>
											</button>
										))
									) : (
										<p
											className="target-option-text px-4 py-3 text-sm"
											style={{
												color: "#374151",
												WebkitTextFillColor: "#374151",
												forcedColorAdjust: "none",
												opacity: 1,
												visibility: "visible",
												textShadow: "0 0 0 #374151",
											}}
										>
											No matching target found
										</p>
									)}
								</div>
							)}
						</div>

						{selectedTarget.length > 0 && !targetIsValid && (
							<p className="text-xs text-[#f34646]">
								Pilih nama yang tersedia dari hasil pencarian.
							</p>
						)}
					</div>

					{/* Input Size */}
					<div className="space-y-2 lg:col-start-2 lg:row-start-1">
						<Label
							htmlFor="input-size"
							className="text-sm font-medium text-black/70"
						>
							Input Size (n)
						</Label>

						<Input
							id="input-size"
							type="number"
							min={2}
							max={maxInputSize}
							value={inputSize}
							disabled={loading || running}
							onChange={(event) => {
								const value = Number(event.target.value);

								setInputSize(
									Math.min(
										maxInputSize,
										Math.max(2, value),
									),
								);
							}}
							className="h-11 rounded-[30px] border-black/15 bg-white transition-all focus-visible:ring-2 focus-visible:ring-[#466cf3]/20 focus-visible:ring-offset-0"
						/>

						<p className="text-xs text-black/45">
							Maximum:{" "}
							<span className="font-medium text-[#466cf3]">
								{maxInputSize.toLocaleString("id-ID")}
							</span>{" "}
							records
						</p>
					</div>
				</div>

				{/* Action Buttons */}
				<div className="flex flex-wrap gap-3 pt-2">
					{/* Run Experiment */}
					<Button
						onClick={runExperiment}
						disabled={
							loading || running || !targetIsValid
						}
						className="h-11 min-w-[180px] bg-[#e6e51e] px-6 text-sm font-medium text-black transition-all duration-200 hover:scale-[1.02] hover:bg-[#d7d517] disabled:scale-100 disabled:opacity-50"
					>
						{running && !fullExperimentRunning ? (
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						) : (
							<Play className="mr-2 h-4 w-4" />
						)}

						{running && !fullExperimentRunning
							? "Running Experiment..."
							: "Run Experiment"}
					</Button>

					{/* Run Full Experiment */}
					<Button
						onClick={runFullExperiment}
						disabled={loading || running}
						className="h-11 min-w-[220px] bg-black px-6 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:bg-black/80 disabled:scale-100 disabled:opacity-50"
					>
						{fullExperimentRunning ? (
							<Loader2 className="mr-2 h-4 w-4 animate-spin" />
						) : (
							<FlaskConical className="mr-2 h-4 w-4" />
						)}

						{fullExperimentRunning
							? "Full Experiment Running..."
							: "Run Full Experiment"}
					</Button>

					{/* Clear Results */}
					<Button
						variant="outline"
						onClick={clearResults}
						disabled={running}
						className="h-11 min-w-[150px] border-black/15 bg-white px-6 text-sm font-medium text-black/65 transition-all duration-200 hover:scale-[1.02] hover:border-[#f34646]/40 hover:bg-[#f34646]/10 hover:text-[#f34646] disabled:scale-100"
					>
						<Trash2 className="mr-2 h-4 w-4" />
						Clear Results
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}