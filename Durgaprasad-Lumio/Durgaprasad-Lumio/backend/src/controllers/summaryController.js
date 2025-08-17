module.exports.generateSummary = async (req, res) => {
    try {
        const { transcript, prompt } = req.body;
        // Call the AI service to generate the summary
        const summary = await callAIService(transcript, prompt);
        res.status(200).json({ summary });
    } catch (error) {
        res.status(500).json({ error: 'Error generating summary' });
    }
};

module.exports.sendEmailHandler = async (req, res) => {
    try {
        const { emailAddresses, summary } = req.body;
        // Call the email sender utility to send the summary
        await sendEmail(emailAddresses, summary);
        res.status(200).json({ message: 'Email sent successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Error sending email' });
    }
};

