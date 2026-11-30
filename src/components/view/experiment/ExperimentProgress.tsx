"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

import {
	Activity,
	Loader2,
	CheckCircle2,
	Circle,
} from "lucide-react";

interface ExperimentProgressProps {
	progress: number;
	total: number;
	fullExperiment: boolean;
}

export default function ExperimentProgress({
	progress,
	total,
	fullExperiment,
}: ExperimentProgressProps) {
	const percentage =
		total > 0 ? Math.min((progress / total) * 100, 100) : 0;

	const activeColor = fullExperiment ? "violet" : "blue";

	return (
		<Card
			className={`overflow-hidden border transition-all duration-300 ${
				fullExperiment
					? "border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-purple-50/50"
					: "border-blue-200 bg-gradient-to-br from-blue-50/70 via-white to-cyan-50/50"
			}`}
		>
			<CardContent className="space-y-6 p-5">
				{/* Header */}
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<div
							className={`rounded-xl p-3 ${
								fullExperiment
									? "bg-violet-100 text-violet-600"
									: "bg-blue-100 text-blue-600"
							}`}
						>
							<Activity className="h-5 w-5 animate-pulse" />
						</div>

						<div>
							<h3 className="font-semibold text-slate-900">
								{fullExperiment
									? "Full Experiment in Progress"
									: "Experiment in Progress"}
							</h3>

							<p className="text-sm text-slate-500">
								Collecting algorithm performance measurements
							</p>
						</div>
					</div>

					<Badge
						className={`animate-pulse border ${
							fullExperiment
								? "border-violet-200 bg-violet-100 text-violet-700 hover:bg-violet-100"
								: "border-blue-200 bg-blue-100 text-blue-700 hover:bg-blue-100"
						}`}
					>
						<Loader2 className="mr-1 h-3 w-3 animate-spin" />
						Running
					</Badge>
				</div>

				{/* Progress */}
				<div className="space-y-3">
					<div className="flex items-center justify-between text-sm">
						<span className="font-medium text-slate-600">
							Experiment Progress
						</span>

						<span
							className={`font-semibold ${
								fullExperiment
									? "text-violet-700"
									: "text-blue-700"
							}`}
						>
							{progress.toLocaleString("id-ID")} /{" "}
							{total.toLocaleString("id-ID")}
						</span>
					</div>

					{/* Progress Bar */}
					<div className="relative">
						<Progress
							value={percentage}
							className={`h-3 overflow-hidden rounded-full bg-slate-200 [&>div]:transition-all [&>div]:duration-500 ${
								fullExperiment
									? "[&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-purple-500"
									: "[&>div]:bg-gradient-to-r [&>div]:from-blue-500 [&>div]:to-cyan-500"
							}`}
						/>
					</div>

					<div className="flex justify-between text-xs">
						<span
							className={`font-medium ${
								fullExperiment
									? "text-violet-600"
									: "text-blue-600"
							}`}
						>
							{percentage.toFixed(0)}% completed
						</span>

						<span className="text-slate-500">
							{Math.max(total - progress, 0).toLocaleString(
								"id-ID",
							)}{" "}
							remaining
						</span>
					</div>
				</div>

				{/* Steps */}
				<div className="grid grid-cols-1 gap-3 md:grid-cols-3">
					<ProgressStep
						title="Prepare Dataset"
						description="Selecting input records"
						status={progress === 0 ? "active" : "completed"}
						color={activeColor}
					/>

					<ProgressStep
						title="Run Algorithms"
						description="Iterative & Recursive"
						status={
							progress > 0 && progress < total
								? "active"
								: progress >= total
									? "completed"
									: "pending"
						}
						color={activeColor}
					/>

					<ProgressStep
						title="Collect Results"
						description="Save measurement data"
						status={
							progress >= total
								? "completed"
								: "pending"
						}
						color={activeColor}
					/>
				</div>
			</CardContent>
		</Card>
	);
}

interface ProgressStepProps {
	title: string;
	description: string;
	status: "pending" | "active" | "completed";
	color: "blue" | "violet";
}

function ProgressStep({
	title,
	description,
	status,
	color,
}: ProgressStepProps) {
	const isBlue = color === "blue";

	const activeStyle = isBlue
		? "border-blue-200 bg-blue-50 shadow-sm shadow-blue-100"
		: "border-violet-200 bg-violet-50 shadow-sm shadow-violet-100";

	const completedStyle =
		"border-emerald-200 bg-emerald-50";

	const pendingStyle =
		"border-slate-200 bg-white/70";

	const iconStyle =
		status === "completed"
			? "text-emerald-500"
			: status === "active"
				? isBlue
					? "text-blue-500"
					: "text-violet-500"
				: "text-slate-400";

	const titleStyle =
		status === "completed"
			? "text-emerald-700"
			: status === "active"
				? isBlue
					? "text-blue-700"
					: "text-violet-700"
				: "text-slate-500";

	return (
		<div
			className={`rounded-xl border p-3 transition-all duration-300 ${
				status === "completed"
					? completedStyle
					: status === "active"
						? activeStyle
						: pendingStyle
			} ${
				status === "active"
					? "scale-[1.02]"
					: "hover:-translate-y-0.5"
			}`}
		>
			<div className="flex items-center gap-2">
				{status === "completed" ? (
					<CheckCircle2
						className={`h-4 w-4 shrink-0 ${iconStyle}`}
					/>
				) : status === "active" ? (
					<Loader2
						className={`h-4 w-4 shrink-0 animate-spin ${iconStyle}`}
					/>
				) : (
					<Circle
						className={`h-4 w-4 shrink-0 ${iconStyle}`}
					/>
				)}

				<span
					className={`text-sm font-medium ${titleStyle}`}
				>
					{title}
				</span>
			</div>

			<p className="mt-2 text-xs text-slate-500">
				{description}
			</p>

			{/* Status indicator */}
			{status === "active" && (
				<div
					className={`mt-3 h-1 w-full overflow-hidden rounded-full ${
						isBlue ? "bg-blue-100" : "bg-violet-100"
					}`}
				>
					<div
						className={`h-full w-1/2 animate-pulse rounded-full ${
							isBlue ? "bg-blue-500" : "bg-violet-500"
						}`}
					/>
				</div>
			)}
		</div>
	);
}