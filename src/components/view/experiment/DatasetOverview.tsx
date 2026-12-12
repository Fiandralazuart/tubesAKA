"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { Database, Columns3, Rows3 } from "lucide-react";

interface DatasetStats {
	totalRows: number;
	totalColumns: number;
	maxInputSize: number;
}

interface DatasetOverviewProps {
	stats?: DatasetStats;
	loading?: boolean;
}

const statisticItems = [
	{
		title: "Total Records",
		key: "totalRows" as const,
		description: "Total records in dataset",
		icon: Database,
		color: "blue",
		iconClass: "bg-[#466cf3]/10 text-[#466cf3]",
		cardClass: "hover:bg-[#466cf3]/5",
	},
	{
		title: "Total Columns",
		key: "totalColumns" as const,
		description: "Available dataset fields",
		icon: Columns3,
		color: "violet",
		iconClass: "bg-[#f34646]/10 text-[#f34646]",
		cardClass: "hover:bg-[#f34646]/5",
	},
	{
		title: "Maximum Input Size",
		key: "maxInputSize" as const,
		description: "Maximum experiment capacity",
		icon: Rows3,
		color: "emerald",
		iconClass: "bg-[#e6e51e] text-black",
		cardClass: "hover:bg-[#e6e51e]/10",
	},
];

export default function DatasetOverview({
	stats,
	loading = false,
}: DatasetOverviewProps) {
	return (
		<section className="grid grid-cols-1 gap-4">
			{statisticItems.map((item) => {
				const Icon = item.icon;

				return (
					<Card
						key={item.title}
						className={`group relative overflow-hidden border border-black/5 transition-all duration-300 hover:-translate-y-1 ${item.cardClass}`}
					>
						{/* Decorative background */}
						<div
							className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-30 ${
								item.color === "blue"
									? "bg-[#466cf3]"
									: item.color === "violet"
										? "bg-[#f34646]"
										: "bg-[#e6e51e]"
							}`}
						/>

						<CardContent className="relative p-5">
							<div className="flex items-start justify-between">
								<div className="space-y-3">
									<p className="text-sm font-medium text-black/55">
										{item.title}
									</p>

									{loading ? (
										<Skeleton className="h-9 w-32" />
									) : (
										<p className="text-3xl font-bold tracking-[-0.03em] transition-colors duration-300">
											{stats?.[item.key]?.toLocaleString(
												"id-ID",
											) ?? 0}
										</p>
									)}

									<p className="text-xs text-black/45">
										{item.description}
									</p>
								</div>

								<div
									className={`rounded-xl p-3 transition-all duration-300 group-hover:scale-110 ${item.iconClass}`}
								>
									<Icon className="h-5 w-5" />
								</div>
							</div>
						</CardContent>
					</Card>
				);
			})}
		</section>
	);
}
