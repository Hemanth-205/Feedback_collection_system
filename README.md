# Feedback Collection System

A full-stack MERN (MongoDB, Express.js, React, Node.js) web application for collecting and managing user feedback.

## Project Description

This application allows users to register, log in, and submit feedback. Users can create, view, edit, and delete their own feedback entries. The system includes role-based access control where admins can view all feedback from all users.

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library (functional components only)
- **React Router DOM v6** - Client-side routing
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling

## Features

- User Registration and Login
- Secure password hashing with bcrypt
- JWT-based authentication
- Protected routes
- Full CRUD operations for feedback:
  - Create new feedback
  - Read user-specific feedback
  - Update existing feedback
  - Delete feedback
- Form validation (frontend and backend)
- Responsive design
- Dashboard with statistics
- Feedback categorization (Bug, Feature, Improvement, Other)
- Star rating system
- Timestamps for all feedback entries
- Role-based access control (User/Admin)

## Project Structure

```
/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackCard.js
│   │   │   ├── FeedbackForm.js
│   │   │   └── Header.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── server/                 # Express backend
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Feedback.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── feedback.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your values:
   ```
   MONGODB_URI=mongodb://localhost:27017/feedback_db
   JWT_SECRET=your_secure_jwt_secret_key
   PORT=5000
   ```

5. Start the server:
   ```bash
   # Development mode (with hot reload)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file for custom API URL:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the React development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register a new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |

### Feedback Routes (`/api/feedback`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user's feedback | Private |
| GET | `/all` | Get all feedback | Admin |
| GET | `/:id` | Get single feedback | Private |
| POST | `/` | Create feedback | Private |
| PUT | `/:id` | Update feedback | Private |
| DELETE | `/:id` | Delete feedback | Private |

## Environment Variables

### Server (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | `mongodb://localhost:27017/feedback_db` |
| JWT_SECRET | Secret key for JWT tokens | `your_super_secret_key` |
| PORT | Server port number | `5000` |

### Client (.env) - Optional

| Variable | Description | Example |
|----------|-------------|---------|
| REACT_APP_API_URL | Backend API URL | `http://localhost:5000/api` |

## Running the Complete Application

1. Start MongoDB (if running locally):
   ```bash
   mongod
   ```

2. In one terminal, start the backend:
   ```bash
   cd server
   npm run dev
   ```

3. In another terminal, start the frontend:
   ```bash
   cd client
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Access your account with email and password
3. **Dashboard**: View your feedback statistics and list
4. **Create Feedback**: Click "New Feedback" to submit feedback
5. **Edit Feedback**: Click "Edit" on any feedback card to modify
6. **Delete Feedback**: Click "Delete" to remove feedback

## Security Features

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens for stateless authentication
- Protected API routes with middleware
- Input validation on both frontend and backend
- CORS enabled for frontend-backend communication

## Author

This project was created as a demonstration of MERN stack development skills.

## License

This project is for educational purposes.
