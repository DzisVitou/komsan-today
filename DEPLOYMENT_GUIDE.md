# Step-by-Step Guide: Deploy to Vercel

This guide will walk you through deploying your "Komsan Today" project to Vercel.

## Prerequisites

Before starting, make sure:
- ✅ Your project works locally (`npm run dev` works)
- ✅ You have a GitHub account (free)
- ✅ Your code is pushed to GitHub (we'll do this if needed)

---

## Step 1: Push Your Code to GitHub

If your code is already on GitHub, skip to Step 2.

### 1.1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** button in the top right corner
3. Click **"New repository"**
4. Fill in:
   - **Repository name**: `komsan-today` (or any name you like)
   - **Description**: (optional) "Daily information hub"
   - **Visibility**: Choose **"Public"** (or Private if you prefer)
5. **DO NOT** check "Add a README file" (we already have one)
6. Click the green **"Create repository"** button

### 1.2: Push Your Code to GitHub

Open your terminal/PowerShell in the project folder (`d:\komsan-today`) and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit"

# Add your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/komsan-today.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note**: If you get an error about authentication, GitHub will show you instructions. You may need to use a Personal Access Token instead of a password.

---

## Step 2: Sign Up / Sign In to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click the **"Sign Up"** button (top right) or **"Log In"** if you already have an account
3. Choose **"Continue with GitHub"** (this is the easiest option)
4. Authorize Vercel to access your GitHub account when prompted

---

## Step 3: Import Your Project

1. After logging in, you'll see the Vercel dashboard
2. Click the **"Add New..."** button (top right)
3. Click **"Project"** from the dropdown menu
4. You'll see a list of your GitHub repositories
5. Find **"komsan-today"** (or whatever you named it) in the list
6. Click the **"Import"** button next to your repository

---

## Step 4: Configure Your Project

Vercel will auto-detect Next.js, but let's verify:

1. **Framework Preset**: Should show "Next.js" (if not, select it from the dropdown)
2. **Root Directory**: Leave as `./` (default)
3. **Build Command**: Should show `npm run build` (default - leave it)
4. **Output Directory**: Leave empty (default - Next.js handles this)
5. **Install Command**: Should show `npm install` (default - leave it)

**You don't need to change anything!** Vercel auto-detects Next.js projects.

---

## Step 5: Deploy!

1. Scroll down to the bottom of the configuration page
2. Click the big blue **"Deploy"** button
3. Wait 1-2 minutes while Vercel builds your project
4. You'll see a progress screen with logs

---

## Step 6: Get Your Live URL

1. Once deployment completes, you'll see a success screen
2. Click the **"Continue to Dashboard"** button
3. You'll see your project with a URL like: `https://komsan-today-xxxxx.vercel.app`
4. **Click on that URL** to open your live site! 🎉

---

## Step 7: (Optional) Custom Domain

If you want a custom domain later:

1. Go to your project dashboard in Vercel
2. Click the **"Settings"** tab
3. Click **"Domains"** in the left sidebar
4. Enter your domain name
5. Follow Vercel's instructions to configure DNS

---

## Future Updates

Every time you push code to GitHub:

1. Vercel automatically detects the changes
2. Creates a new deployment
3. Updates your live site automatically

**No extra steps needed!** Just push to GitHub and Vercel handles the rest.

---

## Troubleshooting

### Build Fails?
- Check the build logs in Vercel dashboard
- Make sure `npm run build` works locally first
- Common issues: missing dependencies, TypeScript errors

### Can't Find My Repository?
- Make sure you've pushed your code to GitHub first
- Check that you've authorized Vercel to access your GitHub account

### Need Help?
- Vercel has great docs: [vercel.com/docs](https://vercel.com/docs)
- Check the deployment logs in your Vercel dashboard

---

## That's It! 🚀

Your app is now live on the internet. Share the URL with anyone!
