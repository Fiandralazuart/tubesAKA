"use client";

import { useExperiment } from "@/components/hooks/useExperiment";

import ExperimentHeader from "./experiment/ExperimentHeader";
import DatasetOverview from "./experiment/DatasetOverview";
import ExperimentConfig from "./experiment/ExperimentConfig";
import ExperimentProgress from "./experiment/ExperimentProgress";
import ExperimentResults from "./experiment/ExperimentResults";
import ExperimentChart from "./experiment/ExperimentChart";

export default function MainView() {
	const experiment = useExperiment();

	return (
		<main className="min-h-screen px-4 py-8 md:px-8 md:py-12">
			<div className="mx-auto max-w-[1128px] space-y-8 md:space-y-12">
				{/* Header */}
				<ExperimentHeader />

				<div className="grid gap-8 lg:grid-cols-[1fr_1.65fr]">
					<div className="space-y-8">
						<DatasetOverview
							stats={experiment.datasetStats}
							loading={experiment.loading}
						/>

						<ExperimentConfig
							headers={experiment.headers}
							selectedField={experiment.selectedField}
							setSelectedField={experiment.setSelectedField}
							selectedTarget={experiment.selectedTarget}
							setSelectedTarget={experiment.setSelectedTarget}
							targetOptions={experiment.targetOptions}
							inputSize={experiment.inputSize}
							setInputSize={experiment.setInputSize}
							maxInputSize={experiment.datasetStats.maxInputSize}
							running={experiment.running}
							fullExperimentRunning={experiment.fullExperimentRunning}
							runExperiment={experiment.runExperiment}
							runFullExperiment={experiment.runFullExperiment}
							clearResults={experiment.clearResults}
							loading={experiment.loading}
						/>
					</div>

					<ExperimentChart results={experiment.results} />
				</div>

				{/* Progress */}
				{experiment.running && (
					<ExperimentProgress
						progress={experiment.experimentProgress}
						total={experiment.experimentTotal}
						fullExperiment={experiment.fullExperimentRunning}
					/>
				)}

				{/* Error */}
				{experiment.error && (
					<div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
						{experiment.error}
					</div>
				)}

				{/* Results */}
				<ExperimentResults
					results={experiment.results}
					removeResult={experiment.removeResult}
					clearResults={experiment.clearResults}
				/>
			</div>
		</main>
	);
}
