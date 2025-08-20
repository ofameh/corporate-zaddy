// Mailchimp API integration for newsletter subscription
// This file should be placed in the /api directory for Vercel deployment

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address' });
  }

  try {
    // Mailchimp API configuration
    // Replace these with your actual Mailchimp credentials
    const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
    const MAILCHIMP_LIST_ID = process.env.MAILCHIMP_LIST_ID;
    const MAILCHIMP_SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX; // e.g., 'us1', 'us2', etc.

    if (!MAILCHIMP_API_KEY || !MAILCHIMP_LIST_ID || !MAILCHIMP_SERVER_PREFIX) {
      console.error('Missing Mailchimp environment variables');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    // Mailchimp API endpoint
    const url = `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`;

    // Prepare the request body for Mailchimp
    const data = {
      email_address: email,
      status: 'subscribed',
      merge_fields: {
        FNAME: '', // You can add first name if available
        LNAME: ''  // You can add last name if available
      }
    };

    // Make request to Mailchimp API
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `apikey ${MAILCHIMP_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      return res.status(200).json({ 
        message: 'Successfully subscribed to newsletter',
        success: true 
      });
    } else {
      // Handle specific Mailchimp errors
      if (result.title === 'Member Exists') {
        return res.status(400).json({ 
          message: 'This email is already subscribed to our newsletter' 
        });
      }
      
      console.error('Mailchimp API error:', result);
      return res.status(400).json({ 
        message: 'Failed to subscribe. Please try again later.' 
      });
    }

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return res.status(500).json({ 
      message: 'Internal server error. Please try again later.' 
    });
  }
}
