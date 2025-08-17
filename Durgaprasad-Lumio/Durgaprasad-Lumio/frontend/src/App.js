import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import PromptInput from './components/PromptInput';
import SummaryEditor from './components/SummaryEditor';
import EmailShare from './components/EmailShare';
import { generateSummary, sendEmail } from './api/summaryApi';

function App() {
  const [transcript, setTranscript] = useState('');
  const [prompt, setPrompt] = useState('');
  const [summary, setSummary] = useState('');
  const [isSummaryGenerated, setIsSummaryGenerated] = useState(false);

  const handleTranscriptUpload = (fileContent) => {
    setTranscript(fileContent);
  };

  const handlePromptChange = (newPrompt) => {
    setPrompt(newPrompt);
  };

  const handleGenerateSummary = async () => {
    const generatedSummary = await generateSummary(transcript, prompt);
    setSummary(generatedSummary);
    setIsSummaryGenerated(true);
  };

  const handleEmailShare = async (emailAddresses) => {
    await sendEmail(emailAddresses, summary);
    alert('Summary sent successfully!');
  };

  return (
    <div>
      <h1>AI Meeting Notes Summarizer</h1>
      <FileUpload onUpload={handleTranscriptUpload} />
      <PromptInput onChange={handlePromptChange} />
      <button onClick={handleGenerateSummary}>Generate Summary</button>
      {isSummaryGenerated && (
        <>
          <SummaryEditor summary={summary} setSummary={setSummary} />
          <EmailShare onShare={handleEmailShare} />
        </>
      )}
    </div>
  );
}

export default App;