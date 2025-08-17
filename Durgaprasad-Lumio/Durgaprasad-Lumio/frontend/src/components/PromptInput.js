import React, { useState } from 'react';

const PromptInput = ({ onPromptSubmit }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onPromptSubmit(prompt);
        setPrompt('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your custom prompt here..."
                rows="4"
                cols="50"
                required
            />
            <button type="submit">Generate Summary</button>
        </form>
    );
};

export default PromptInput;