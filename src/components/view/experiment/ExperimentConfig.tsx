"use client";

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
	return (
		<Card className="overflow-hidden border-blue-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
			<CardHeader>
				<div className="flex items-center gap-3">
					{/* Configuration Icon */}
					<div className="rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 p-2.5 text-blue-700">
						<Settings2 className="h-5 w-5" />
					</div>

					<div>
						<CardTitle className="text-slate-900">
							Experiment Configuration
						</CardTitle>

						<CardDescription className="mt-1 text-slate-500">
							Configure the parameters for your Binary Search
							experiment.
						</CardDescription>
					</div>
				</div>
			</CardHeader>

			<CardContent className="space-y-6">
				{/* Configuration Inputs */}
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
					{/* Search Field */}
					<div className="space-y-2">
						<Label
							htmlFor="search-field"
							className="text-sm font-medium text-slate-700"
						>
							Search Field
						</Label>

						<Select
							value={selectedField}
							onValueChange={(value) => {
								if (value !== null) {
									setSelectedField(value);
								}
							}}
							disabled={loading || running}
						>
							<SelectTrigger
								id="search-field"
								className="h-11 w-full rounded-lg border-slate-200 bg-white transition-all hover:border-blue-300 focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-0"
							>
								<SelectValue placeholder="Select column to search" />
							</SelectTrigger>

							<SelectContent className="max-h-72">
								{headers.map((header) => (
									<SelectItem
										key={header}
										value={header}
										className="cursor-pointer focus:bg-blue-50 focus:text-blue-700"
									>
										{header}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{/* Target Value */}
					<div className="space-y-2">
						<Label
							htmlFor="target-value"
							className="text-sm font-medium text-slate-700"
						>
							Target Value
						</Label>

						<Select
							value={selectedTarget}
							onValueChange={(value) => {
								if (value !== null) {
									setSelectedTarget(value);
								}
							}}
							disabled={
								loading ||
								running ||
								targetOptions.length === 0
							}
						>
							<SelectTrigger
								id="target-value"
								className="h-11 w-full rounded-lg border-slate-200 bg-white transition-all hover:border-violet-300 focus:ring-2 focus:ring-violet-500/20 focus:ring-offset-0"
							>
								<SelectValue placeholder="Select value to find" />
							</SelectTrigger>

							<SelectContent className="max-h-72">
								{targetOptions.map((target) => (
									<SelectItem
										key={target}
										value={target}
										className="cursor-pointer focus:bg-violet-50 focus:text-violet-700"
									>
										{target}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{/* Input Size */}
					<div className="space-y-2">
						<Label
							htmlFor="input-size"
							className="text-sm font-medium text-slate-700"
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
							className="h-11 rounded-lg border-slate-200 bg-white transition-all focus-visible:ring-2 focus-visible:ring-cyan-500/20 focus-visible:ring-offset-0"
						/>

						<p className="text-xs text-slate-500">
							Maximum:{" "}
							<span className="font-medium text-cyan-700">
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
						disabled={loading || running}
						className="h-11 min-w-[180px] bg-blue-600 px-6 text-sm font-medium text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:scale-[1.02] hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/25 disabled:scale-100 disabled:opacity-50"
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
						className="h-11 min-w-[220px] bg-violet-600 px-6 text-sm font-medium text-white shadow-md shadow-violet-600/20 transition-all duration-200 hover:scale-[1.02] hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-600/25 disabled:scale-100 disabled:opacity-50"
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
						className="h-11 min-w-[150px] border-slate-200 bg-white px-6 text-sm font-medium text-slate-600 transition-all duration-200 hover:scale-[1.02] hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:scale-100"
					>
						<Trash2 className="mr-2 h-4 w-4" />
						Clear Results
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}