# AI Meeting Notes App

## Overview
The AI Meeting Notes App is a full-stack application designed to help users summarize and share meeting notes or call transcripts efficiently. By leveraging AI technology, users can upload text transcripts and receive structured summaries based on custom prompts. The application also allows users to edit the generated summaries and share them via email.

## Features
- Upload text transcripts for processing.
- Input custom instructions for summary generation.
- Generate structured summaries based on user prompts.
- Edit generated summaries before sharing.
- Share summaries via email to specified recipients.

## Tech Stack
- **Frontend**: React.js
- **Backend**: Node.js with Express
- **AI Service**: External AI service for generating summaries (e.g., OpenAI, etc.)
- **Email Service**: Mailing service for sending emails (e.g., Nodemailer)

## Project Structure
```
ai-meeting-notes-app
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   │   └── summaryController.js
│   │   ├── routes
│   │   │   └── summaryRoutes.js
│   │   ├── services
│   │   │   └── aiService.js
│   │   └── utils
│   │       └── emailSender.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── App.js
│   │   ├── components
│   │   │   ├── FileUpload.js
│   │   │   ├── PromptInput.js
│   │   │   ├── SummaryEditor.js
│   │   │   └── EmailShare.js
│   │   ├── api
│   │   │   └── summaryApi.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## API Usage
- **POST /api/summarize**: Upload a transcript and custom prompt to generate a summary.
- **POST /api/send-email**: Send the edited summary to specified email addresses.

## Deployment
Instructions for deploying the application will be provided in the respective backend and frontend README files. 

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.