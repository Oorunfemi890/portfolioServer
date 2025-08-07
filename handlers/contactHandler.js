const { sendContactEmail } = require('../services/contact.service');

const contactFormHandler = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    await sendContactEmail({ name, email, message });

    res.status(200).json({ message: 'Your message was sent successfully.' });
  } catch (error) {
    console.error('Error in contactFormHandler:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
};

module.exports = { contactFormHandler };
