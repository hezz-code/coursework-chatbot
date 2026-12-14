Queen Elizabeth II Chatbot

A React-based website featuring an interactive chatbot that answers questions about Queen Elizabeth II's life and reign. The website also includes a timeline of important events and information pages covering privacy, cookies and terms of use.

The chatbot uses an Express server to match user messages against predefined keywords and return relevant responses. It can also suggest follow-up questions and includes a guarded conversation state when a user sends an insult.

Technologies Used

React and Vite – for the website frontend.

React Router – for navigation between pages.

Node.js and Express – for the chatbot backend and API.

How to Run the Project

You will need Node.js and npm installed.

Install the frontend dependencies from the project root:

npm install

Install the backend dependencies:

cd myserver
npm install

Start the backend server:

node server.js

In a separate terminal, return to the project root and start the frontend:

npm run dev

Open the local URL provided by Vite in your browser.