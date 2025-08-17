import React, { useState } from 'react';

const SummaryEditor = ({ initialSummary, onSave }) => {
    const [summary, setSummary] = useState(initialSummary);

    const handleChange = (event) => {
        setSummary(event.target.value);
    };

    const handleSave = () => {
        onSave(summary);
    };

    return (
        <div>
            <h2>Edit Summary</h2>
            <textarea
                value={summary}
                onChange={handleChange}
                rows="10"
                cols="50"
            />
            <br />
            <button onClick={handleSave}>Save Changes</button>
        </div>
    );
};

export default SummaryEditor;