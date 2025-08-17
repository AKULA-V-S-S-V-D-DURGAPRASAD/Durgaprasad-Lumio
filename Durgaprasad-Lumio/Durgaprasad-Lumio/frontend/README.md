# AI Meeting Notes App

## Overview
The AI Meeting Notes App is a full-stack application designed to help users summarize and share meeting notes or call transcripts. The application leverages AI to generate structured summaries based on user-defined prompts, making it easier to extract key information and action items from discussions.

## Features
- Upload text transcripts for processing.
- Input custom instructions for summary generation.
- Generate and edit structured summaries.
- Share summaries via email.

## Tech Stack
- **Frontend**: React.js
- **Backend**: Node.js with Express
- **AI Service**: [Your chosen AI service, e.g., OpenAI, etc.]
- **Email Service**: [Your chosen email service, e.g., Nodemailer, etc.]

## Frontend Setup
1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```
4. Open your browser and go to `http://localhost:3000` to access the application.

## Backend Setup
1. Navigate to the `backend` directory:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

## API Endpoints
- **POST /api/summarize**: Generate a summary from the uploaded transcript and prompt.
- **POST /api/send-email**: Send the generated summary to specified email addresses.

## Usage
1. Upload a text transcript using the file upload component.
2. Enter a custom prompt for summarization.
3. Click "Generate Summary" to receive a structured summary.
4. Edit the summary as needed.
5. Enter recipient email addresses and click "Share" to send the summary via email.

## Deployment
Instructions for deploying the application will be provided in the main README file located in the root directory of the project. 

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.