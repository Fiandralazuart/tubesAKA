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
		iconClass:
			"bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",
		cardClass: "hover:border-blue-200 hover:shadow-blue-100/50",
	},
	{
		title: "Total Columns",
		key: "totalColumns" as const,
		description: "Available dataset fields",
		icon: Columns3,
		color: "violet",
		iconClass:
			"bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400",
		cardClass: "hover:border-violet-200 hover:shadow-violet-100/50",
	},
	{
		title: "Maximum Input Size",
		key: "maxInputSize" as const,
		description: "Maximum experiment capacity",
		icon: Rows3,
		color: "emerald",
		iconClass:
			"bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400",
		cardClass: "hover:border-emerald-200 hover:shadow-emerald-100/50",
	},
];

export default function DatasetOverview({
	stats,
	loading = false,
}: DatasetOverviewProps) {
	return (
		<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
			{statisticItems.map((item) => {
				const Icon = item.icon;

				return (
					<Card
						key={item.title}
						className={`group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.cardClass}`}
					>
						{/* Decorative background */}
						<div
							className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-30 ${
								item.color === "blue"
									? "bg-blue-400"
									: item.color === "violet"
										? "bg-violet-400"
										: "bg-emerald-400"
							}`}
						/>

						<CardContent className="relative p-5">
							<div className="flex items-start justify-between">
								<div className="space-y-3">
									<p className="text-sm font-medium text-muted-foreground">
										{item.title}
									</p>

									{loading ? (
										<Skeleton className="h-9 w-32" />
									) : (
										<p className="text-3xl font-bold tracking-tight transition-colors duration-300">
											{stats?.[item.key]?.toLocaleString(
												"id-ID",
											) ?? 0}
										</p>
									)}

									<p className="text-xs text-muted-foreground">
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
