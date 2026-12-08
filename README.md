# TechAssess Prototype

A front-end assessment prototype using HTML, CSS and vanilla JavaScript. No database or Node.js server is required.

## Run locally
1. Extract the ZIP.
2. Open the `TechAssess-Prototype` folder in VS Code.
3. Install the VS Code **Live Server** extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.

## Features
- Student name and instructions before the test
- 20 MCQs: 5 Python, 5 SQL, 5 DSA and 5 Aptitude
- 20-minute countdown with automatic submission
- Previous/next navigation and question jump panel
- Answer selection and unanswered-question warning
- Automatic scoring (5 marks per correct answer, no negative marking)
- Subject-wise result breakdown
- Correct answers and explanations for every question
- Local browser result history and CSV export

## Important prototype limitation
This is a client-side demo. The question bank and correct answers are present in JavaScript, so this is not secure for a real examination. Results are stored in the current browser using LocalStorage. A production platform needs a backend, authentication, server-side scoring and a database.
