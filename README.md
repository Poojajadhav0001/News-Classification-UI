# News UI Assignment

A responsive React + Vite news dashboard built for the Frontend Developer Trainee assignment.

## Features

- Displays 24 sample news articles in a clean card-based layout
- Supports title-based search
- Supports category filtering: `All`, `Automotive`, `Non-Automotive`
- Simulates AI-based classification with structured JSON output fields:
  - `Category`
  - `Type`
  - `FocusArea`
  - `Region`
- Works well on both mobile and desktop

## AI Prompt Sample

```text
Classify the news into:
- Category: Automotive / Non-Automotive / Not Relevant
- Type: OE / Aftermarket
- FocusArea: EV / Technology / Finance / Supply Chain / Manufacturing / Mobility
- Region: Global / USA / Europe / Asia

Return output in JSON format only.
```

## How Classification Works

This project uses a simulated AI classifier implemented with keyword-based logic in [src/data/newsData.jsx](/Users/arjunarunmore/news-ui/src/data/newsData.jsx). Each article is transformed into this structured format:

```json
{
  "Category": "Automotive",
  "Type": "OE",
  "FocusArea": "EV",
  "Region": "Global"
}
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
