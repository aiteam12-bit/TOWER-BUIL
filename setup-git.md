# Git Setup Guide for Data Collection Form

## Step 1: Install Git

### Option A: Download from Git Website
1. Go to https://git-scm.com/download/win
2. Download the latest version for Windows
3. Run the installer and follow the setup wizard
4. Restart your terminal/PowerShell after installation

### Option B: Use Chocolatey (if you have it)
```powershell
choco install git
```

### Option C: Use Winget
```powershell
winget install Git.Git
```

## Step 2: Configure Git (First Time Setup)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Initialize Git Repository
```bash
# Navigate to your project folder
cd d:\game

# Initialize Git repository
git init

# Add all files to Git
git add .

# Make your first commit
git commit -m "Initial commit: Data collection form with modern UI"

# Check status
git status
```

## Step 4: Create GitHub Repository

1. Go to https://github.com
2. Sign in to your account
3. Click the "+" icon in the top right
4. Select "New repository"
5. Name it: `data-collection-form`
6. Make it public or private (your choice)
7. **Don't** initialize with README (we already have one)
8. Click "Create repository"

## Step 5: Connect to GitHub
```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/data-collection-form.git

# Push your code to GitHub
git branch -M main
git push -u origin main
```

## Step 6: Verify
1. Go to your GitHub repository URL
2. You should see all your files there:
   - index.html
   - styles.css
   - script.js
   - README.md
   - package.json
   - .gitignore

## Future Updates
```bash
# When you make changes to your files:
git add .
git commit -m "Description of your changes"
git push
```

## Quick Commands Reference
```bash
git status          # Check what files have changed
git add .           # Add all changes
git commit -m "msg" # Commit changes with a message
git push            # Push to GitHub
git pull            # Pull latest changes from GitHub
```

## Troubleshooting

### If Git is not recognized:
1. Restart your terminal/PowerShell
2. Check if Git is in your PATH: `where git`
3. Try using the full path: `"C:\Program Files\Git\bin\git.exe"`

### If you get authentication errors:
1. Use GitHub CLI: `gh auth login`
2. Or set up SSH keys
3. Or use GitHub Desktop for easier management



