const { sendMail } = require('../utils/mailer');
const process = require('process');

const sendContactEmail = async ({ name, email, message }) => {
  const toAdmin = {
    to: process.env.RECEIVER_EMAIL,
    subject: 'New Contact Message from Portfolio',
    html: `
      <h3>You've received a new message from your portfolio</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `,
  };

  const toUser = {
    to: email,
    subject: 'We received your message!',
    html: `
      <p>Hello ${name},</p>
      <p>Thank you for reaching out! I have received your message and will get back to you shortly.</p>
      <p>Best regards,<br/>Ayomide Olorunfemi</p>
    `,
  };

  await sendMail(toAdmin);
  await sendMail(toUser);
};

module.exports = { sendContactEmail };
