"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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
	Play,
	FlaskConical,
	Trash2,
	Loader2,
	Settings2,
	Search,
	X,
	Check,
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
	const searchContainerRef = useRef<HTMLDivElement>(null);

	const nameFieldAvailable = headers.includes("Name");

	useEffect(() => {
		if (nameFieldAvailable && selectedField !== "Name") {
			setSelectedField("Name");
		}
	}, [nameFieldAvailable, selectedField, setSelectedField]);

	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (
				searchContainerRef.current &&
				!searchContainerRef.current.contains(event.target as Node)
			) {
				setTargetListOpen(false);
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);

		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
		};
	}, []);

	const filteredTargets = useMemo(() => {
		const normalizedQuery = targetQuery.trim().toLowerCase();

		return targetOptions.filter((target) =>
			target.toLowerCase().includes(normalizedQuery),
		);
	}, [targetOptions, targetQuery]);

	const targetIsValid =
		selectedTarget.length > 0 && targetOptions.includes(selectedTarget);

	const handleSelectTarget = (target: string) => {
		setSelectedTarget(target);
		setTargetQuery(target);
		setTargetListOpen(false);
	};

	const handleClearTarget = () => {
		setTargetQuery("");
		setSelectedTarget("");
		setTargetListOpen(true);
	};

	return (
		<Card className="overflow-visible rounded-lg border border-gray-200 bg-white shadow-sm">
			<CardHeader className="border-b border-gray-100 px-5 py-5">
				<div className="flex items-center gap-3">
					<div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e6e51e] text-black">
						<Settings2 className="h-5 w-5" />
					</div>

					<div>
						<CardTitle className="text-base font-semibold text-gray-900">
							Experiment Configuration
						</CardTitle>

						<CardDescription className="mt-1 text-sm text-gray-500">
							Configure the parameters for your Binary Search
							experiment.
						</CardDescription>
					</div>
				</div>
			</CardHeader>

			<CardContent className="space-y-6 p-5">
				<div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
					<div className="space-y-2">
						<Label className="text-sm font-medium text-gray-700">
							Search Field
						</Label>

						<div className="flex h-10 items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3">
							<span className="text-sm font-medium text-gray-800">
								Name
							</span>

							<span className="text-xs font-medium text-gray-500">
								Fixed Field
							</span>
						</div>
					</div>

					<div className="space-y-2">
						<Label
							htmlFor="input-size"
							className="text-sm font-medium text-gray-700"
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
									Math.min(maxInputSize, Math.max(2, value)),
								);
							}}
							className="h-10 rounded-md border-gray-200 bg-white focus-visible:border-[#466cf3] focus-visible:ring-2 focus-visible:ring-[#466cf3]/15 focus-visible:ring-offset-0"
						/>

						<p className="text-xs text-gray-500">
							Maximum:{" "}
							<span className="font-medium text-[#466cf3]">
								{maxInputSize.toLocaleString("id-ID")}
							</span>{" "}
							records
						</p>
					</div>

					<div className="space-y-2 lg:col-span-2">
						<Label
							htmlFor="target-value"
							className="text-sm font-medium text-gray-700"
						>
							Target Value
						</Label>

						<div ref={searchContainerRef} className="relative">
							<div className="relative">
								<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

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
									onKeyDown={(event) => {
										if (
											event.key === "Enter" &&
											filteredTargets.length > 0
										) {
											event.preventDefault();
											handleSelectTarget(
												filteredTargets[0],
											);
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
									className="h-10 rounded-md border-gray-200 bg-white pl-9 pr-10 focus-visible:border-[#466cf3] focus-visible:ring-2 focus-visible:ring-[#466cf3]/15 focus-visible:ring-offset-0"
								/>

								{targetQuery.length > 0 && (
									<button
										type="button"
										aria-label="Clear target search"
										onMouseDown={(event) =>
											event.preventDefault()
										}
										onClick={handleClearTarget}
										className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</div>

							{targetListOpen && (
								<div
									id="target-value-options"
									role="listbox"
									className="mt-2 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white p-1.5 shadow-md"
								>
									{filteredTargets.length > 0 ? (
										filteredTargets.map((target) => (
											<button
												key={target}
												type="button"
												role="option"
												aria-selected={
													target === selectedTarget
												}
												onMouseDown={(event) =>
													event.preventDefault()
												}
												onClick={() =>
													handleSelectTarget(target)
												}
												className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
													target === selectedTarget
														? "bg-[#f34646]/10 font-medium text-[#e13e3e]"
														: "text-gray-700 hover:bg-gray-50"
												}`}
											>
												<span>{target}</span>

												{target === selectedTarget && (
													<Check className="h-4 w-4 shrink-0 text-[#e13e3e]" />
												)}
											</button>
										))
									) : (
										<p className="px-3 py-3 text-sm text-gray-500">
											No matching target found
										</p>
									)}
								</div>
							)}
						</div>

						{selectedTarget.length > 0 && !targetIsValid && (
							<p className="text-xs text-red-500">
								Pilih nama yang tersedia dari hasil pencarian.
							</p>
						)}
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-5">
					<Button
						onClick={runExperiment}
						disabled={loading || running || !targetIsValid}
						className="h-10 min-w-[165px] rounded-md bg-[#e6e51e] px-4 text-sm font-semibold text-black shadow-none transition-colors hover:bg-[#d8d817] disabled:cursor-not-allowed disabled:opacity-50"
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

					<Button
						onClick={runFullExperiment}
						disabled={loading || running}
						className="h-10 min-w-[190px] rounded-md bg-gray-900 px-4 text-sm font-semibold text-white shadow-none transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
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

					<Button
						variant="outline"
						onClick={clearResults}
						disabled={running}
						className="h-10 min-w-[135px] rounded-md border-gray-200 bg-white px-4 text-sm font-medium text-gray-600 shadow-none transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
					>
						<Trash2 className="mr-2 h-4 w-4" />
						Clear Results
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
