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
					? "border-[#f34646]/25 bg-[#f34646]/10"
					: "border-[#466cf3]/25 bg-[#466cf3]/10"
			}`}
		>
			<CardContent className="space-y-6 p-5">
				{/* Header */}
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<div
							className={`rounded-xl p-3 ${
								fullExperiment
									? "bg-[#f34646] text-white"
									: "bg-[#466cf3] text-white"
							}`}
						>
							<Activity className="h-5 w-5 animate-pulse" />
						</div>

						<div>
							<h3 className="font-semibold text-black">
								{fullExperiment
									? "Full Experiment in Progress"
									: "Experiment in Progress"}
							</h3>

							<p className="text-sm text-black/55">
								Collecting algorithm performance measurements
							</p>
						</div>
					</div>

					<Badge
						className={`animate-pulse border ${
							fullExperiment
								? "border-[#f34646]/20 bg-[#f34646]/10 text-[#f34646] hover:bg-[#f34646]/10"
								: "border-[#466cf3]/20 bg-[#466cf3]/10 text-[#466cf3] hover:bg-[#466cf3]/10"
						}`}
					>
						<Loader2 className="mr-1 h-3 w-3 animate-spin" />
						Running
					</Badge>
				</div>

				{/* Progress */}
				<div className="space-y-3">
					<div className="flex items-center justify-between text-sm">
						<span className="font-medium text-black/65">
							Experiment Progress
						</span>

						<span
							className={`font-semibold ${
								fullExperiment
									? "text-[#f34646]"
									: "text-[#466cf3]"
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
							className={`h-3 overflow-hidden rounded-full bg-black/10 [&>div]:transition-all [&>div]:duration-500 ${
								fullExperiment
									? "[&>div]:bg-[#f34646]"
									: "[&>div]:bg-[#466cf3]"
							}`}
						/>
					</div>

					<div className="flex justify-between text-xs">
						<span
							className={`font-medium ${
								fullExperiment
									? "text-[#f34646]"
									: "text-[#466cf3]"
							}`}
						>
							{percentage.toFixed(0)}% completed
						</span>

						<span className="text-black/45">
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
		? "border-[#466cf3]/20 bg-[#466cf3]/10"
		: "border-[#f34646]/20 bg-[#f34646]/10";

	const completedStyle =
		"border-[#e6e51e]/60 bg-[#e6e51e]/25";

	const pendingStyle =
		"border-black/10 bg-white/70";

	const iconStyle =
		status === "completed"
			? "text-black"
			: status === "active"
				? isBlue
					? "text-[#466cf3]"
					: "text-[#f34646]"
				: "text-black/35";

	const titleStyle =
		status === "completed"
			? "text-black"
			: status === "active"
				? isBlue
					? "text-[#466cf3]"
					: "text-[#f34646]"
				: "text-black/55";

	return (
		<div
			className={`rounded-[36px] border p-3 transition-all duration-300 ${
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

			<p className="mt-2 text-xs text-black/55">
				{description}
			</p>

			{/* Status indicator */}
			{status === "active" && (
				<div
					className={`mt-3 h-1 w-full overflow-hidden rounded-full ${
						isBlue ? "bg-[#466cf3]/10" : "bg-[#f34646]/10"
					}`}
				>
					<div
						className={`h-full w-1/2 animate-pulse rounded-full ${
							isBlue ? "bg-[#466cf3]" : "bg-[#f34646]"
						}`}
					/>
				</div>
			)}
		</div>
	);
}