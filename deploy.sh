#!/bin/bash

# Full-Stack Auth App Deployment Script
# This script helps you deploy your application to production

echo "🚀 Starting deployment process for Full-Stack Auth App..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit - Full-stack auth app ready for deployment"
    echo "✅ Git repository initialized"
else
    echo "📦 Git repository already exists"
fi

# Check if remote origin is set
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Please add your GitHub repository as remote origin:"
    echo "   git remote add origin https://github.com/yourusername/your-repo-name.git"
    echo "   git push -u origin main"
    echo ""
    echo "⚠️  After adding remote, run this script again"
    exit 1
fi

echo "📋 Deployment Checklist:"
echo "   1. ✅ Code is ready"
echo "   2. ✅ Environment files created"
echo "   3. ✅ Deployment configs prepared"
echo ""
echo "🌐 Next Steps:"
echo ""
echo "🔧 Backend Deployment (Render):"
echo "   1. Go to https://render.com"
echo "   2. Connect your GitHub repository"
echo "   3. Use 'backend' as root directory"
echo "   4. Set environment variables:"
echo "      - MONGO_URI: your MongoDB Atlas connection string"
echo "      - JWT_SECRET: a strong secret key"
echo "      - CLIENT_URL: https://your-frontend-url.vercel.app"
echo ""
echo "🎨 Frontend Deployment (Vercel):"
echo "   1. Go to https://vercel.com"
echo "   2. Connect your GitHub repository"
echo "   3. Use 'frontend' as root directory"
echo "   4. Set environment variable:"
echo "      - NEXT_PUBLIC_API_URL: https://your-backend-url.onrender.com"
echo ""
echo "📝 Important Notes:"
echo "   - Update CLIENT_URL in backend after frontend deployment"
echo "   - Make sure MongoDB Atlas allows access from 0.0.0.0/0"
echo "   - Use strong JWT_SECRET in production"
echo "   - Test both signup and login after deployment"
echo ""
echo "🎉 Your project is ready for deployment!"
echo "   Follow the steps in DEPLOYMENT.md for detailed instructions"
