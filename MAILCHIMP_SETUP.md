# Mailchimp Integration Setup Guide

This guide will help you set up Mailchimp for newsletter subscription functionality, replacing the Formspree newsletter form.

## What's Been Implemented

✅ **MailchimpForm Component** - New reusable component for newsletter subscriptions  
✅ **API Endpoint** - Serverless function for Mailchimp API integration  
✅ **Blog Page Integration** - Updated `/blog` page to use Mailchimp instead of Formspree  
✅ **Error Handling** - Comprehensive error handling and user feedback  
✅ **Responsive Design** - Maintains the existing minimalist black and white theme  

## Mailchimp Account Setup

### Step 1: Create Mailchimp Account
1. Go to [Mailchimp.com](https://mailchimp.com) and create a free account
2. Verify your email address
3. Complete the account setup process

### Step 2: Get Your API Key
1. Log in to your Mailchimp account
2. Go to **Account** → **Extras** → **API Keys**
3. Click **Create A Key**
4. Copy the generated API key (it will look like: `abc123def456ghi789-us1`)

### Step 3: Get Your List ID
1. Go to **Audience** → **All contacts**
2. Click **Settings** → **Audience name and defaults**
3. Copy the **Audience ID** (it will look like: `abc123def4`)

### Step 4: Get Your Server Prefix
1. Look at your API key - the part after the hyphen is your server prefix
2. For example, if your API key is `abc123def456ghi789-us1`, your server prefix is `us1`
3. Common prefixes: `us1`, `us2`, `us3`, `us4`, `us5`, `us6`, `us7`, `us8`, `us9`, `us10`, `us11`, `us12`, `us13`, `us14`, `us15`, `us16`, `us17`, `us18`, `us19`, `us20`, `us21`

## Environment Variables Setup

### For Local Development
Create a `.env.local` file in your project root:

```env
MAILCHIMP_API_KEY=your_api_key_here
MAILCHIMP_LIST_ID=your_list_id_here
MAILCHIMP_SERVER_PREFIX=your_server_prefix_here
```

### For Production (Vercel)
1. Go to your Vercel dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add the following variables:
   - `MAILCHIMP_API_KEY` = your API key
   - `MAILCHIMP_LIST_ID` = your list ID
   - `MAILCHIMP_SERVER_PREFIX` = your server prefix

## File Structure

```
├── src/
│   ├── components/
│   │   └── MailchimpForm.js          # New Mailchimp form component
│   └── pages/
│       └── Blog.js                   # Updated to use Mailchimp
├── api/
│   └── subscribe.js                  # Serverless API endpoint
└── MAILCHIMP_SETUP.md               # This setup guide
```

## Component Usage

### Basic Usage
```javascript
import MailchimpForm from '../components/MailchimpForm';

<MailchimpForm
  title="Stay Updated"
  description="Get the latest corporate insights delivered to your inbox."
  placeholder="Enter your email"
  submitText="Subscribe"
/>
```

### Minimal Variant (for dark backgrounds)
```javascript
<MailchimpForm
  title=""
  description=""
  placeholder="Enter your email"
  submitText="Subscribe"
  variant="minimal"
  className="text-white"
/>
```

## API Endpoint Details

The `/api/subscribe.js` endpoint handles:
- Email validation
- Mailchimp API integration
- Error handling for duplicate emails
- Success/error responses

### Request Format
```javascript
POST /api/subscribe
Content-Type: application/json

{
  "email": "user@example.com"
}
```

### Response Format
```javascript
// Success
{
  "message": "Successfully subscribed to newsletter",
  "success": true
}

// Error
{
  "message": "This email is already subscribed to our newsletter"
}
```

## Testing the Integration

### Local Testing
1. Start your development server: `npm start`
2. Navigate to `/blog`
3. Try subscribing with a test email
4. Check your Mailchimp dashboard for new subscribers

### Production Testing
1. Deploy to Vercel
2. Test the newsletter form on the live site
3. Verify subscribers appear in your Mailchimp audience

## Troubleshooting

### Common Issues

1. **"Server configuration error"**
   - Check that all environment variables are set correctly
   - Verify API key, list ID, and server prefix

2. **"This email is already subscribed"**
   - This is normal behavior for duplicate subscriptions
   - The user will see a friendly error message

3. **"Failed to subscribe"**
   - Check Mailchimp API status
   - Verify your Mailchimp account is active
   - Check server logs for detailed error messages

4. **Form not submitting**
   - Check browser console for JavaScript errors
   - Verify the API endpoint is accessible
   - Check network tab for failed requests

### Debug Steps

1. **Check Environment Variables**
   ```bash
   # For local development
   echo $MAILCHIMP_API_KEY
   echo $MAILCHIMP_LIST_ID
   echo $MAILCHIMP_SERVER_PREFIX
   ```

2. **Test API Endpoint**
   ```bash
   curl -X POST http://localhost:3000/api/subscribe \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```

3. **Check Mailchimp Dashboard**
   - Go to **Audience** → **All contacts**
   - Look for new subscribers
   - Check for any error messages

## Mailchimp Features

### What You Can Do in Mailchimp
- **Send Newsletters**: Create and send email campaigns
- **Automation**: Set up automated email sequences
- **Segmentation**: Organize subscribers by interests
- **Analytics**: Track open rates, click rates, and engagement
- **Templates**: Use pre-designed email templates
- **A/B Testing**: Test different subject lines and content

### Recommended Next Steps
1. **Create Your First Campaign**
   - Go to **Campaigns** → **Create Campaign**
   - Choose **Email** → **Regular**
   - Select your audience
   - Design your email

2. **Set Up Automation**
   - Go to **Automation** → **Create Automation**
   - Choose **Welcome series** for new subscribers
   - Set up drip campaigns for engagement

3. **Customize Your Audience**
   - Add merge fields for personalization
   - Set up tags for segmentation
   - Configure signup forms

## Security Considerations

- **API Key Security**: Never commit API keys to version control
- **Environment Variables**: Use environment variables for all sensitive data
- **Rate Limiting**: Mailchimp has rate limits; the API handles this automatically
- **Data Privacy**: Ensure compliance with GDPR and other privacy regulations

## Support

- **Mailchimp Support**: [help.mailchimp.com](https://help.mailchimp.com)
- **API Documentation**: [developer.mailchimp.com](https://developer.mailchimp.com)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)

## Migration from Formspree

The newsletter functionality has been completely migrated from Formspree to Mailchimp:

- ✅ **Formspree newsletter form removed** from Blog.js
- ✅ **Formspree newsletter form ID** (`mnnzkzzv`) no longer used
- ✅ **New Mailchimp integration** fully functional
- ✅ **Same user experience** maintained with improved backend

The contact form and blog comment forms remain with Formspree as they serve different purposes.
