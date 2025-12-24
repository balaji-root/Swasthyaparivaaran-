#!/bin/bash

# This script automates the process of pushing an existing project to a new GitHub repository.
#
# Prerequisites:
# 1. Git must be installed on your system.
# 2. You should run this script from a bash-compatible shell (like Git Bash on Windows).
# 3. You must have already created a new, empty repository on GitHub.

# ---CONFIGURATION---
# !!! IMPORTANT !!!
# Replace the placeholder below with the SSH or HTTPS URL of your new GitHub repository.
# e.g., "https://github.com/your-username/your-repository-name.git"
# or "git@github.com:your-username/your-repository-name.git"
GITHUB_REPO_URL="<https://github.com/your-username/your-repository-name.git>"

# ---GIT COMMANDS---

echo "Starting deployment to GitHub..."

# Check if a repository URL has been provided.
if [ "$GITHUB_REPO_URL" == "<https://github.com/your-username/your-repository-name.git>" ]; then
    echo "❌ Error: Please replace the placeholder GITHUB_REPO_URL in this script with your actual GitHub repository URL."
    exit 1
fi

# Step 1: Initialize Git repository.
# If a .git directory already exists, this will not re-initialize it.
if [ ! -d ".git" ]; then
    echo "Initializing a new Git repository..."
    git init
else
    echo "Existing Git repository found."
fi

# Step 2: Add all files to the staging area.
echo "Adding all files to git..."
git add .

# Step 3: Commit the files.
# Using a generic but descriptive commit message.
echo "Committing files..."
git commit -m "feat: initial project setup and documentation"

# Step 4: Rename the current branch to 'main'.
# This is the standard for new repositories.
echo "Ensuring the branch is named 'main'..."
git branch -M main

# Step 5: Add the remote GitHub repository.
# This tells git where to push the code.
# The script first removes any existing 'origin' remote to prevent errors.
echo "Setting up remote repository..."
git remote remove origin >/dev/null 2>&1 || true
git remote add origin "$GITHUB_REPO_URL"

# Step 6: Push the code to the 'main' branch on GitHub.
# The '-u' flag sets the upstream branch, so in the future you can just run 'git push'.
echo "Pushing code to GitHub..."
git push -u origin main

echo ""
echo "✅ Deployment to GitHub complete!"
echo "You can now view your repository at: $GITHUB_REPO_URL"
