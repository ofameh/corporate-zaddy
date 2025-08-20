# Formspree Integration Setup Guide

This guide will help you set up Formspree for the Corporate Zaddy website forms.

## What's Been Integrated

The following forms have been integrated with Formspree:

1. **Contact Form** (`/contact` page) - Main contact form with comprehensive fields ✅ **CONFIGURED**
2. **Comment Form** (Blog post pages) - For blog post comments ✅ **CONFIGURED**
3. **Newsletter Subscription** - Migrated to Mailchimp integration ✅ **MIGRATED**
4. **Reusable Components** - `ContactForm.js` for use across the site

## Form Configuration Summary

| Form Type | Form ID | Status | Location |
|-----------|---------|--------|----------|
| Contact Form | `mdkdvrgy` | ✅ Active | `/contact` page |
| Newsletter Subscription | `mnnzkzzv` | ❌ Migrated to Mailchimp | `/blog` page |
| Blog Comments | `xblkvkko` | ✅ Active | All blog post pages |

## Setup Instructions

### Step 1: Create Formspree Account

1. Go to [Formspree.io](https://formspree.io) and create a free account
2. Verify your email address

### Step 2: Create Forms in Formspree

#### Contact Form
1. In your Formspree dashboard, click "New Form"
2. Name it "Contact Form" or "Corporate Zaddy Contact"
3. Copy the form ID (it will look like `xrgjabqr` or similar)
4. Replace `YOUR_FORMSPREE_FORM_ID` in `src/pages/Contact.js` line 89

#### Comment Form
1. Create another form named "Blog Comments"
2. Copy the form ID
3. Replace `YOUR_COMMENT_FORM_ID` in `src/pages/BlogPost.js` line 15

#### Newsletter Form
1. Create another form named "Newsletter Subscription"
2. Copy the form ID
3. Replace `YOUR_NEWSLETTER_FORM_ID` in `src/pages/Blog.js` line 12
**Note: Newsletter functionality has been migrated to Mailchimp. See MAILCHIMP_SETUP.md for details.**

### Step 3: Update Form IDs in Code

Replace the placeholder form IDs in these files:

#### `src/pages/Contact.js` ✅ **COMPLETED**
```javascript
// Line 97 - Contact form configured with form ID: mdkdvrgy
<ContactForm
  formId="mdkdvrgy"
  // ... other props
/>
```

#### `src/pages/BlogPost.js` ✅ **COMPLETED**
```javascript
// Line 19 - Blog comments form configured with form ID: xblkvkko
const [commentState, handleCommentSubmit] = useForm('xblkvkko');
```

#### `src/pages/Blog.js` ✅ **MIGRATED TO MAILCHIMP**
```javascript
// Newsletter functionality migrated to Mailchimp integration
// See MAILCHIMP_SETUP.md for details
```

### Step 4: Configure Form Notifications

In your Formspree dashboard:

1. **Email Notifications**: Set up email notifications for each form
2. **Webhook Integration** (Optional): Configure webhooks for custom integrations
3. **Spam Protection**: Enable spam protection features
4. **Auto-responders**: Set up auto-responder emails for form submissions

### Step 5: Test the Forms

1. Start your development server: `npm start`
2. Navigate to `/contact` and test the contact form
3. Go to any blog post and test the comment form
4. Visit `/blog` and test the newsletter subscription
5. Check your Formspree dashboard to see submissions

## Form Features

### Contact Form (`/contact`)
- **Fields**: Name, Email, Phone, Company, Service Required, Message
- **Validation**: Built-in Formspree validation
- **Success State**: Shows confirmation message
- **Error Handling**: Displays validation errors
- **Loading States**: Shows spinner during submission

### Comment Form (Blog Posts)
- **Fields**: Name, Email, Website (optional), Comment
- **Features**: Same validation and state handling as contact form
- **Success State**: Shows "Comment Posted!" message

### Newsletter Form (Blog Page)
- **Status**: Migrated to Mailchimp integration
- **New Component**: `MailchimpForm.js`
- **API Endpoint**: `/api/subscribe.js`
- **Features**: Enhanced error handling and Mailchimp integration
- **Documentation**: See `MAILCHIMP_SETUP.md`

## Customization Options

### ContactForm Component
```javascript
<ContactForm
  formId="your_form_id"
  title="Custom Title"
  description="Custom description"
  fields={['name', 'email', 'phone', 'company', 'service', 'message']}
  submitText="Custom Submit Text"
  className="custom-classes"
/>
```

### MailchimpForm Component (Replaces NewsletterForm)
```javascript
<MailchimpForm
  title="Custom Title"
  description="Custom description"
  placeholder="Custom placeholder"
  submitText="Custom Submit Text"
  variant="minimal" // or "default"
  className="custom-classes"
/>
```

## Styling

All forms follow the minimalist black and white theme:
- **Primary Colors**: Black (#000000) and white (#ffffff)
- **Accent Colors**: Gray tones for borders and text
- **Focus States**: Black ring on focus
- **Hover Effects**: Subtle scale animations
- **Loading States**: Spinning indicators

## Troubleshooting

### Common Issues

1. **Form not submitting**: Check that the form ID is correct
2. **Validation errors not showing**: Ensure `ValidationError` component is imported
3. **Styling issues**: Check that Tailwind CSS is properly configured
4. **Email not receiving**: Check Formspree dashboard and spam folder

### Debug Steps

1. Open browser developer tools
2. Check the Network tab for form submissions
3. Look for any JavaScript errors in the Console
4. Verify form IDs match between code and Formspree dashboard

## Additional Features

### Spam Protection
Formspree includes built-in spam protection. You can configure additional settings in your dashboard.

### File Uploads
To add file upload capability to the contact form, add a file input field and configure it in Formspree.

### Custom Webhooks
Set up webhooks in Formspree to integrate with other services like CRM systems or databases.

## Support

For Formspree-specific issues, visit their [documentation](https://help.formspree.io/) or contact their support.

For code-related issues, check the React and Formspree React documentation.
