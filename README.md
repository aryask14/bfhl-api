# BFHL API

A REST API that processes arrays and returns categorized data according to BFHL assignment requirements.

## API Endpoint

- **Method**: POST
- **Route**: `/bfhl`
- **Status Code**: 200 (success)

## Request Format

```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

## Response Format

```json
{
  "is_success": true,
  "user_id": "john_doe_29082025",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Setup

1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Test: `node test.js`

## Deployment

The API can be deployed to Vercel, Railway, Render, or any Node.js hosting platform.

## Project Structure

```
bfhl-api/
├── index.js              # Main server file
├── package.json          # Dependencies
├── vercel.json          # Vercel configuration
├── test.js              # Test script
└── README.md            # This file
``` 