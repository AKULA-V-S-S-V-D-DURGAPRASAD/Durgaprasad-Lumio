import React, { useState } from 'react';

const EmailShare = ({ summary }) => {
    const [emails, setEmails] = useState('');
    const [error, setError] = useState('');

    const handleEmailChange = (e) => {
        setEmails(e.target.value);
    };

    const validateEmails = (emailList) => {
        const emailArray = emailList.split(',').map(email => email.trim());
        const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailArray.every(email => validEmailRegex.test(email));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateEmails(emails)) {
            setError('Please enter valid email addresses separated by commas.');
            return;
        }
        setError('');

        // Call the API to send the email
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ emails: emails.split(','), summary }),
            });

            if (!response.ok) {
                throw new Error('Failed to send email');
            }

            alert('Email sent successfully!');
            setEmails('');
        } catch (error) {
            setError('Error sending email: ' + error.message);
        }
    };

    return (
        <div>
            <h3>Share Summary via Email</h3>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={emails}
                    onChange={handleEmailChange}
                    placeholder="Enter recipient email addresses, separated by commas"
                    rows="3"
                    required
                />
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Send Email</button>
            </form>
        </div>
    );
};

export default EmailShare;