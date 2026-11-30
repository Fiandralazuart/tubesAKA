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
		<main className="min-h-screen bg-muted/30 p-4 md:p-8">
			<div className="mx-auto max-w-7xl space-y-6">
				{/* Header */}
				<ExperimentHeader />

				{/* Dataset statistics */}
				<DatasetOverview
					stats={experiment.datasetStats}
					loading={experiment.loading}
				/>

				{/* Configuration */}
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

				{/* Chart */}
				<ExperimentChart results={experiment.results} />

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
