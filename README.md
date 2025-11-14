# Full-Stack Authentication App

A simple full-stack web application with role-based authentication built with Node.js, Express, MongoDB, and Next.js.

## Features

- Role-based signup (User/Admin)
- Secure login with JWT authentication
- Protected dashboard routes
- Password hashing with bcrypt
- Role-specific dashboard display

## Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- CORS for cross-origin requests

### Frontend
- Next.js with React
- TailwindCSS for styling
- Cookie-based authentication

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB Atlas account (for free database)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/your_database
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Update `.env` with your backend URL:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

5. Start the frontend development server:
```bash
npm run dev
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Click "Sign Up" to create a new account with role selection (User or Admin)
3. After signup, you'll be redirected to the dashboard
4. Or click "Login" to sign in with existing credentials
5. The dashboard displays your name and role

## API Endpoints

- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login existing user
- `GET /auth/me` - Get current user info (protected)

## Project Structure

```
project1/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── .env
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── pages/
│   │   ├── _app.js
│   │   ├── index.js
│   │   ├── signup.js
│   │   ├── login.js
│   │   └── dashboard.js
│   ├── styles/
│   │   └── globals.css
│   ├── utils/
│   │   └── auth.js
│   ├── .env
│   ├── .env.example
│   ├── next.config.js
│   └── package.json
└── README.md
```

## Deployment

### Backend (Render/Railway)
1. Push your code to GitHub
2. Connect your repository to Render or Railway
3. Set environment variables in the deployment platform
4. Deploy

### Frontend (Vercel/Netlify)
1. Push your code to GitHub
2. Connect your repository to Vercel or Netlify
3. Set environment variables for the API URL
4. Deploy

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - Token expiration time
- `CLIENT_URL` - Frontend URL for CORS

### Frontend
- `NEXT_PUBLIC_API_URL` - Backend API URL

## License

ISC
