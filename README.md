Full-Stack CSV Analysis Tool

Predict. Prevent. Protect.

Take-Home Assignment (48 Hours)

This project is a full-stack web application that allows users to upload a CSV file, view it in a table, select a column, compute statistics, and generate a histogram.
All CSV parsing and computations are performed server-side, while the frontend renders results using APIs.

Tech Stack
Frontend

React (Vite)

Bootstrap

Axios

Chart.js + react-chartjs-2

Backend

Node.js

Express

Multer (file upload)

csv-parser

In-memory storage (Map)

Features UI

Upload CSV file (CSV only)

Render CSV as a table

Column selector

Statistics panel

Histogram visualization

Computation Rules

Numeric stats: min, max, mean, median

Mode:

Numeric → most frequent exact value

Categorical → most frequent value

If no value repeats → null

Missing values:

Ignored in numeric calculations

Missing count shown

Histogram:

Numeric columns only

Dynamic bin sizing

Gracefully handles small datasets and identical values

API Contract
 Upload CSV

POST /api/upload

Request

multipart/form-data

Field name: file

Response

{
  "dataset_id": "uuid",
  "columns": [
    { "name": "Age", "type": "number" },
    { "name": "City", "type": "string" }
  ]
}

 Get Dataset Table

GET /api/dataset/:id/table

Response

[
  { "Name": "Alice", "Age": 25, "City": "New York" },
  { "Name": "Bob", "Age": 30, "City": "London" }
]

Get Column Statistics

GET /api/dataset/:id/column/:col/stats

Response (numeric)

{
  "min": 22,
  "max": 30,
  "mean": 25.6,
  "median": 25,
  "mode": null,
  "missing": 1
}


Response (categorical)

{
  "mode": ["London"],
  "missing": 0
}

Get Histogram

GET /api/dataset/:id/column/:col/hist

Response

[
  { "binStart": 55000, "binEnd": 60000, "count": 3 },
  { "binStart": 60000, "binEnd": 65000, "count": 4 }
]

Setup Instructions
Backend
cd myCV--backend
npm install
npm run dev


Server runs at:

http://localhost:3000

Frontend
cd myCV
npm install
npm run dev


App runs at:

http://localhost:5173

Project Structure
backend/
 ├── controllers/
 ├── routes/
 ├── utils/
 ├── index.js

frontend/
 ├── components/
 ├── pages/
 ├── services/
 ├── App.jsx

Design Decisions

In-memory Map storage used for simplicity and speed

Backend handles all parsing and calculations (as required)

Dynamic histogram bins for better visualization on small datasets

Chart.js component registration handled explicitly (v3+ requirement)

Assumptions

CSV files are UTF-8 encoded

Column names are unique

Dataset size ≈ 1000 rows (fits in memory)

Single-user usage (no persistence required)

Limitations

Data is lost on server restart

No authentication

No pagination for very large datasets

No CSV persistence or export

Safety & Validation

Accepts CSV files only

Handles empty or malformed files gracefully

Returns readable error messages

Ignores invalid numeric values in calculations

Sample CSV

A sample CSV (sample.csv) is included for testing:

Name,Age,City,Salary
Alice,25,New York,55000
Bob,30,London,62000
Charlie,28,Paris,58000
David,,Berlin,61000

Submission

GitHub repository includes:

Frontend

Backend

README (this file)

Submission follows guidelines provided in the official assignment repository.

Status

✔ All mandatory requirements completed
✔ Optional UI enhancements included
✔ Ready for evaluation


Author:Abdul Rahman