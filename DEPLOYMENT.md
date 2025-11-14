# Deployment Guide

This guide will help you deploy your full-stack authentication application to production.

## Prerequisites

1. GitHub repository with your code
2. MongoDB Atlas account (for database)
3. Vercel account (for frontend)
4. Render or Railway account (for backend)

## Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code to the repository:

```bash
git init
git add .
git commit -m "Initial commit - Full-stack auth app"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

## Step 2: Deploy Backend (Render)

### Option A: Render (Recommended)

1. Go to [render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: your-app-backend
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variables:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/your_database
   JWT_SECRET=your_production_jwt_secret_key_here
   JWT_EXPIRES_IN=7d
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```

6. Click "Create Web Service"

### Option B: Railway

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables in the "Variables" tab
5. Railway will automatically deploy

## Step 3: Deploy Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "New Project" → "Import Git Repository"
3. Select your repository
4. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com
   ```

6. Click "Deploy"

## Step 4: Update CORS Settings

After deployment, update your backend's CLIENT_URL environment variable to match your deployed frontend URL.

## Step 5: Test Your Deployed App

1. Visit your frontend URL (e.g., `https://your-app.vercel.app`)
2. Test signup and login functionality
3. Verify the dashboard displays correctly

## Environment Variables Summary

### Backend (Render/Railway)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_strong_jwt_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-frontend-domain.vercel.app
```

### Frontend (Vercel)
```
NEXT_PUBLIC_API_URL=https://your-backend-domain.onrender.com
```

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Make sure CLIENT_URL in backend matches your frontend URL exactly
2. **Database Connection**: Verify your MongoDB URI is correct and network access is enabled
3. **Build Failures**: Check that all dependencies are installed and scripts are correct
4. **Environment Variables**: Ensure all required variables are set in production

### Debugging Tips:

- Check deployment logs for errors
- Test API endpoints directly with Postman or curl
- Verify environment variables are properly set
- Ensure MongoDB Atlas allows access from your deployment platform

## Production URLs Example

After successful deployment, you'll have:
- Frontend: `https://your-auth-app.vercel.app`
- Backend: `https://your-auth-backend.onrender.com`
- API: `https://your-auth-backend.onrender.com/auth/*`

## Next Steps

1. Add custom domain names (optional)
2. Set up monitoring and analytics
3. Implement additional features like email verification
4. Add proper error handling and logging
5. Set up CI/CD pipeline for automatic deployments

Congratulations! Your full-stack authentication app is now live! 🎉
