# 🔍 Binary Search Lab

**Binary Search Lab** is a web-based application developed as part of the *Tugas Besar Analisis dan Kompleksitas Algoritma (AKA)*. This application is designed to demonstrate, analyze, and compare the performance of **Iterative Binary Search** and **Recursive Binary Search** through interactive experiments and execution-time benchmarking.

The application allows users to experiment with different dataset sizes, search fields, and target values to observe how both algorithms perform.

---

## ✨ Features

- **Iterative Binary Search**  
  Search implementation using iteration and looping.

- **Recursive Binary Search**  
  Search implementation using recursive function calls.

- **Interactive Experiment**  
  Run a single experiment by selecting a field, target value, and input size.

- **Full Experiment**  
  Perform multiple experiments automatically to compare algorithm performance across different input sizes.

- **Performance Benchmarking**  
  Measure and compare the execution time of Iterative and Recursive Binary Search.

- **Performance Visualization**  
  Visualize execution-time comparisons through interactive charts.

- **Experiment Results**  
  View recorded experiment results, including execution time, search index, and result verification.

- **Performance Summary**  
  Compare average execution times, identify the faster algorithm, and observe the speed advantage based on completed experiments.

- **Dataset Overview**  
  Display dataset information, including total records, total columns, and maximum input size.

---

## 🛠️ Tech Stack

- **Next.js** – React framework for web application development
- **React** – UI library
- **TypeScript** – Type-safe JavaScript
- **Tailwind CSS** – Utility-first CSS framework
- **shadcn/ui** – UI components
- **Recharts** – Data visualization and charts
- **Lucide React** – Icon library

---

## 📊 Dataset

This application uses the `healthcare_dataset.csv` dataset.

The dataset is stored locally in the project's public directory:

```text
public/
└── dataset/
    └── healthcare_dataset.csv
```

The dataset is loaded directly by the application and used as the data source for Binary Search experiments.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

You can verify your installation by running:

```bash
node -v
npm -v
```

### Installation

Clone this repository:

```bash
git clone https://github.com/USERNAME/tubes-aka.git
```

Navigate to the project directory:

```bash
cd tubes-aka
```

Install dependencies:

```bash
npm install
```

### Run Development Server

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🧪 How to Use

### 1. View Dataset Overview

Explore the dataset information, including:

- Total records
- Total columns
- Maximum input size

### 2. Configure an Experiment

Select the parameters for your experiment:

- **Field** – The column used for searching
- **Target** – The value to search for
- **Input Size** – The number of records used in the experiment

### 3. Run an Experiment

Click **Run Experiment** to execute Iterative and Recursive Binary Search using the selected configuration.

The application will record:

- Iterative execution time
- Recursive execution time
- Iterative search result
- Recursive search result
- Result verification status

### 4. Run Full Experiment

Click **Run Full Experiment** to conduct experiments automatically across multiple input sizes.

This allows users to observe and compare the performance of both algorithms under different input sizes.

### 5. Analyze the Results

Use the performance chart and experiment results to analyze:

- Execution-time differences
- Performance trends as input size increases
- Which algorithm is faster
- Average execution time
- Speed advantage
- Search result consistency

---

## 📁 Project Structure

```text
