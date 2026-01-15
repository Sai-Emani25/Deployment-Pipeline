# Setup Instructions for Deployment Pipeline

Follow these steps to set up your deployment pipeline:

## Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Deployment Pipeline with GitHub Actions"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository (e.g., "deployment-pipeline-demo")
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)

## Step 3: Connect and Push

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your actual GitHub username and repository name.

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section (in the left sidebar)
4. Under "Source", select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

**Note:** The `gh-pages` branch will be created automatically by the GitHub Action on the first deployment.

## Step 5: Wait for First Deployment

1. Go to the **Actions** tab in your repository
2. You should see a workflow running
3. Wait for it to complete (usually takes 2-3 minutes)
4. Once complete, the `gh-pages` branch will be created

## Step 6: Configure GitHub Pages (if not done automatically)

1. Go back to **Settings** → **Pages**
2. If not already set, select `gh-pages` branch
3. Your site will be published at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## Step 7: Test the Pipeline

Make a small change to test automatic deployment:

```bash
# Edit index.html or any file
git add .
git commit -m "Test: Update content"
git push
```

Go to the **Actions** tab to watch your deployment in real-time!

## Troubleshooting

### Workflow doesn't run
- Check that the workflow file is at `.github/workflows/deploy.yml`
- Ensure you pushed to the `main` branch

### Deployment fails
- Check the Actions tab for error logs
- Ensure ESLint passes: `npm run lint`
- Fix any linting errors: `npm run lint:fix`

### GitHub Pages not working
- Wait 5-10 minutes after first deployment
- Check that `gh-pages` branch exists
- Verify Pages settings point to `gh-pages` branch

## Earning Points

✅ **Repository Link**: Share your repository URL to earn points!

Example: `https://github.com/yourusername/deployment-pipeline-demo`

---

**Need Help?** Check the [GitHub Actions Documentation](https://docs.github.com/en/actions) or [GitHub Pages Guide](https://docs.github.com/en/pages)
