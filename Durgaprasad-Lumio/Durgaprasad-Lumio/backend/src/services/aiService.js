const axios = require('axios');

const AI_SERVICE_URL = 'https://api.example.com/generate-summary'; // Replace with actual AI service URL

const callAIService = async (transcript, prompt) => {
    try {
        const response = await axios.post(AI_SERVICE_URL, {
            transcript,
            prompt
        });
        return response.data.summary; // Adjust based on the actual response structure
    } catch (error) {
        console.error('Error calling AI service:', error);
        throw new Error('Failed to generate summary');
    }
};

module.exports = {
    callAIService
};