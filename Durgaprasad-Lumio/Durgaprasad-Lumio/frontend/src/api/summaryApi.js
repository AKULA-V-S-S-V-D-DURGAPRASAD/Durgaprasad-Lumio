import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL as needed

export const generateSummary = async (transcript, prompt) => {
    try {
        const response = await axios.post(`${API_URL}/generate-summary`, {
            transcript,
            prompt
        });
        return response.data;
    } catch (error) {
        console.error('Error generating summary:', error);
        throw error;
    }
};

export const sendEmail = async (summary, recipients) => {
    try {
        const response = await axios.post(`${API_URL}/send-email`, {
            summary,
            recipients
        });
        return response.data;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};