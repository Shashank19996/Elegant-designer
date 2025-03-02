const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Create new contact
    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    // Send email notification
    // Note: In production, you would use real SMTP credentials
    const transporter = nodemailer.createTransport({
      host: 'smtp.example.com',
      port: 587,
      secure: false,
      auth: {
        user: 'username@example.com',
        pass: 'password'
      }
    });

    // Email content
    const mailOptions = {
      from: 'noreply@elegantdesigner.com',
      to: 'admin@elegantdesigner.com',
      subject: 'New Contact Form Submission',
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}
        Message: ${message}
      `
    };

    // Sending email is commented out since we don't have real credentials
    // await transporter.sendMail(mailOptions);

    res.status(201).json({
      success: true,
      data: contact,
      message: 'Your message has been sent successfully!'
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    });
  }
};
