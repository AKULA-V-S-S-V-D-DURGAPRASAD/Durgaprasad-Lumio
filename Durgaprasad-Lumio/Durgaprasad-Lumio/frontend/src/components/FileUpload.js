import React, { useState } from 'react';

const FileUpload = ({ onFileUpload }) => {
    const [file, setFile] = useState(null);

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleUpload = () => {
        if (file) {
            onFileUpload(file);
            setFile(null);
        }
    };

    return (
        <div>
            <input type="file" accept=".txt" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload Transcript</button>
        </div>
    );
};

export default FileUpload;