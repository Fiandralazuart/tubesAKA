import { Badge } from "@/components/ui/badge";
import { FlaskConical, Activity } from "lucide-react";

export default function ExperimentHeader() {
	return (
		<header className="relative overflow-hidden rounded-[36px] bg-white p-6 md:p-10">
			<div className="pointer-events-none absolute right-0 top-0 h-52 w-52 rounded-full bg-[#e6e51e]/25 blur-3xl" />
			<div className="pointer-events-none absolute bottom-0 right-40 h-36 w-36 rounded-full bg-[#466cf3]/15 blur-3xl" />

			<div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<div className="space-y-3">
					{/* Badges */}
					<div className="flex flex-wrap items-center gap-2">
						<Badge className="border border-black/10 bg-[#e6e51e] text-black hover:bg-[#e6e51e]">
							<Activity className="mr-1 h-3 w-3" />
							Algorithm Analysis
						</Badge>

						<Badge className="border border-[#466cf3]/20 bg-[#466cf3]/10 text-[#466cf3] hover:bg-[#466cf3]/10">
							Interactive Experiment
						</Badge>
					</div>

					{/* Title */}
					<div>
						<h1 className="max-w-[760px] text-[40px] font-bold leading-[1.05] tracking-[-0.035em] text-black md:text-[57px] md:leading-[60px]">
							Binary Search Lab
						</h1>

						<p className="mt-4 max-w-2xl text-base leading-7 tracking-[-0.02em] text-black/65 md:text-lg">
							Explore and compare the performance of iterative and recursive
							Binary Search through controlled experiments using different
							input sizes.
						</p>
					</div>
				</div>

				{/* Icon */}
				<div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-[36px] bg-[#f34646] text-white">
					<div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-[#466cf3]" />
					<FlaskConical className="h-9 w-9" />
				</div>
			</div>
		</header>
	);
}