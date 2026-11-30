import { Badge } from "@/components/ui/badge";
import { FlaskConical, Activity } from "lucide-react";

export default function ExperimentHeader() {
	return (
		<header className="relative overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-sm md:p-8">
			{/* Decorative background */}
			<div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-10 right-32 h-40 w-40 rounded-full bg-violet-400/10 blur-3xl" />

			<div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<div className="space-y-3">
					{/* Badges */}
					<div className="flex flex-wrap items-center gap-2">
						<Badge className="border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-50">
							<Activity className="mr-1 h-3 w-3" />
							Algorithm Analysis
						</Badge>

						<Badge className="border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-50">
							Interactive Experiment
						</Badge>
					</div>

					{/* Title */}
					<div>
						<h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
							Binary Search Lab
						</h1>

						<p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
							Explore and compare the performance of iterative and recursive
							Binary Search through controlled experiments using different
							input sizes.
						</p>
					</div>
				</div>

				{/* Icon */}
				<div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/20">
					<FlaskConical className="h-8 w-8" />
				</div>
			</div>
		</header>
	);
}