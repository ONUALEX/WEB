# Thought Pyramid Art Centre - API Contracts

## Overview
Backend integration for contact form submissions and newsletter subscriptions with MongoDB storage.

## Mock Data Location
- **File**: `/app/frontend/src/data/mock.js`
- **Mocked Features**: 
  - Contact form submissions (currently localStorage)
  - Newsletter subscriptions (currently localStorage)

## Database Collections

### 1. Contact Submissions Collection: `contact_submissions`
```json
{
  "_id": "auto-generated",
  "name": "string (required)",
  "email": "string (required, email format)",
  "message": "string (required)",
  "created_at": "datetime (auto)",
  "status": "string (default: 'new')"
}
```

### 2. Newsletter Subscribers Collection: `newsletter_subscribers`
```json
{
  "_id": "auto-generated",
  "email": "string (required, unique, email format)",
  "subscribed_at": "datetime (auto)",
  "active": "boolean (default: true)"
}
```

## API Endpoints

### Contact Form Endpoints

#### POST /api/contact
Create new contact submission
- **Request Body**: `{ name, email, message }`
- **Response**: `{ id, name, email, message, created_at, status }`
- **Status**: 201 Created

#### GET /api/contact
Get all contact submissions
- **Response**: Array of contact submissions
- **Status**: 200 OK

### Newsletter Endpoints

#### POST /api/newsletter/subscribe
Subscribe to newsletter
- **Request Body**: `{ email }`
- **Response**: `{ id, email, subscribed_at, active }`
- **Status**: 201 Created
- **Error**: 400 if email already exists

#### GET /api/newsletter/subscribers
Get all newsletter subscribers
- **Response**: Array of subscribers
- **Status**: 200 OK

## Frontend Integration Changes

### Files to Update:
1. **`/app/frontend/src/pages/Home.jsx`**
   - Remove localStorage usage in `handleContactSubmit`
   - Remove localStorage usage in `handleNewsletterSubmit`
   - Replace with axios POST requests to backend
   - Add proper error handling
   - Update success messages

### Integration Steps:
1. Import axios (already imported)
2. Use `BACKEND_URL` environment variable (already set up)
3. Replace localStorage calls with API calls
4. Handle loading states
5. Handle error responses

## Implementation Checklist

### Backend:
- [ ] Create Pydantic models for ContactSubmission and NewsletterSubscriber
- [ ] Create POST /api/contact endpoint
- [ ] Create GET /api/contact endpoint  
- [ ] Create POST /api/newsletter/subscribe endpoint with duplicate check
- [ ] Create GET /api/newsletter/subscribers endpoint
- [ ] Add email validation
- [ ] Add error handling

### Frontend:
- [ ] Update handleContactSubmit to call POST /api/contact
- [ ] Update handleNewsletterSubmit to call POST /api/newsletter/subscribe
- [ ] Add loading states during API calls
- [ ] Handle API errors gracefully
- [ ] Remove localStorage references

### Testing:
- [ ] Test contact form submission and retrieval
- [ ] Test newsletter subscription
- [ ] Test duplicate email prevention for newsletter
- [ ] Test email validation
- [ ] Test error scenarios
