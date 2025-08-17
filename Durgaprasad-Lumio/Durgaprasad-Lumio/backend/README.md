# AI Meeting Notes App - Backend

## Overview
The AI Meeting Notes App is a full-stack application designed to summarize meeting notes and transcripts using AI. The backend is built with Node.js and Express, providing API endpoints for processing uploaded transcripts and sending email summaries.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd ai-meeting-notes-app/backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the backend server, run:
```
npm start
```
The server will run on `http://localhost:5000` by default.

## API Endpoints

### Generate Summary
- **Endpoint:** `POST /api/summarize`
- **Description:** Accepts a text transcript and a custom prompt to generate a summary.
- **Request Body:**
  ```json
  {
    "transcript": "string",
    "prompt": "string"
  }
  ```
- **Response:**
  ```json
  {
    "summary": "string"
  }
  ```

### Send Email
- **Endpoint:** `POST /api/send-email`
- **Description:** Sends the generated summary to specified email addresses.
- **Request Body:**
  ```json
  {
    "emails": ["string"],
    "summary": "string"
  }
  ```
- **Response:**
  ```json
  {
    "message": "Email sent successfully"
  }
  ```

## Tech Stack
- Node.js
- Express
- Axios (for API calls)
- Nodemailer (for sending emails)

## License
This project is licensed under the MIT License. See the LICENSE file for more details.