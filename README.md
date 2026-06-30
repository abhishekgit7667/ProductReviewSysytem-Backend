# Product Review System - Backend

## Overview

This is the backend of the Product Review System built using Node.js, Express.js, and MySQL. It provides REST APIs to perform CRUD operations on product reviews.

## Tech Stack

- Node.js
- Express.js
- MySQL
- MySQL2
- CORS
- Dotenv

## Features

- Add a new review
- Get all reviews
- Update an existing review
- Delete a review
- RESTful API
- MySQL database integration

## Project Structure

```
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── reviewController.js
│
├── routes/
│   └── reviewRoutes.js
│
├── node_modules/
│
├── .env
├── package.json
├── server.js
└── README.md
```

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Go to backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

## Environment Variables

Create a `.env` file

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=product_review_db
```

## Run the Server

```bash
npm start
```

or

```bash
nodemon server.js
```

Server runs at

```
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/reviews | Get all reviews |
| POST | /api/reviews | Add review |
| PUT | /api/reviews/:id | Update review |
| DELETE | /api/reviews/:id | Delete review |

## Database

MySQL Database

Table Name

```
reviews
```

## Author

Abhishek Singh
