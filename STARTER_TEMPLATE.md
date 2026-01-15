# Smart Deploy - Starter Template

Use this template to quickly get started with Smart Deploy in your project.

## 📋 Step 1: Choose Your Platform

### GitHub Pages
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    permissions:
      contents: write
      pull-requests: write
    
    steps:
      - uses: your-username/deployment-pipeline@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          deployment_platform: github-pages
          enable_linting: true
          enable_notifications: true
```

### Netlify
```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    permissions:
      contents: read
      pull-requests: write
    
    steps:
      - uses: your-username/deployment-pipeline@v1
        with:
          deployment_platform: netlify
          netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          netlify_site_id: ${{ secrets.NETLIFY_SITE_ID }}
          enable_linting: true
          enable_notifications: true
```

### Vercel
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    permissions:
      contents: read
      pull-requests: write
    
    steps:
      - uses: your-username/deployment-pipeline@v1
        with:
          deployment_platform: vercel
          vercel_token: ${{ secrets.VERCEL_TOKEN }}
          vercel_org_id: ${{ secrets.VERCEL_ORG_ID }}
          vercel_project_id: ${{ secrets.VERCEL_PROJECT_ID }}
          enable_linting: true
          enable_notifications: true
```

## 📋 Step 2: Add Required Secrets

Go to your repository settings → Secrets and variables → Actions → New repository secret

### For GitHub Pages
- No additional secrets needed (uses `GITHUB_TOKEN` automatically)

### For Netlify
1. **NETLIFY_AUTH_TOKEN**
   - Go to Netlify → User Settings → Applications → Personal Access Tokens
   - Create new token
   - Copy and add as secret

2. **NETLIFY_SITE_ID**
   - Go to your Netlify site → Site Settings → General
   - Copy "Site ID" (under "Site information")
   - Add as secret

### For Vercel
1. **VERCEL_TOKEN**
   - Go to Vercel → Settings → Tokens
   - Create new token
   - Copy and add as secret

2. **VERCEL_ORG_ID**
   - Run: `npx vercel login`
   - Run: `npx vercel link`
   - Check `.vercel/project.json` for `orgId`
   - Add as secret

3. **VERCEL_PROJECT_ID**
   - Same as above, check `.vercel/project.json` for `projectId`
   - Add as secret

### Optional: For Slack Notifications
1. **SLACK_WEBHOOK**
   - Go to Slack → Apps → Incoming Webhooks
   - Create new webhook
   - Copy webhook URL
   - Add as secret

## 📋 Step 3: Create Workflow File

Create `.github/workflows/deploy.yml` in your repository with your chosen template from Step 1.

## 📋 Step 4: Customize (Optional)

Add these options to customize your deployment:

### Custom Build Command
```yaml
build_command: 'npm run build'
build_dir: 'dist'
```

### Custom Domain (GitHub Pages)
```yaml
cname: 'www.example.com'
```

### Strict Linting
```yaml
enable_linting: true
lint_fail_on_error: true
```

### Enable Tests
```yaml
enable_tests: true
```

### Use Different Package Manager
```yaml
package_manager: 'pnpm'  # or 'yarn'
```

### Slack Notifications
```yaml
slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

### Custom File Patterns
```yaml
files_to_copy: '*.html,*.css,*.js,dist/**,assets/**'
exclude_files: 'node_modules/**,*.md,tests/**'
```

### Build Artifacts
```yaml
create_artifact: true
artifact_name: 'production-build'
artifact_retention_days: 30
```

## 📋 Step 5: Test Your Deployment

1. Commit and push your workflow file:
   ```bash
   git add .github/workflows/deploy.yml
   git commit -m "Add deployment workflow"
   git push
   ```

2. Go to your repository → Actions tab

3. Watch your workflow run

4. Check the deployment URL in the workflow output

## ✅ Complete Example

Here's a fully configured example:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    permissions:
      contents: write
      pull-requests: write
    
    steps:
      - name: 🚀 Deploy with Smart Deploy
        id: deploy
        uses: your-username/deployment-pipeline@v1
        with:
          # Platform
          github_token: ${{ secrets.GITHUB_TOKEN }}
          deployment_platform: github-pages
          cname: 'www.example.com'
          
          # Build
          build_command: 'npm run build'
          build_dir: 'dist'
          
          # Quality
          enable_linting: true
          lint_fail_on_error: true
          enable_tests: true
          
          # Configuration
          node_version: '18'
          package_manager: 'npm'
          
          # Notifications
          enable_notifications: true
          slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
          
          # Performance
          enable_cache: true
          create_artifact: true
          artifact_retention_days: 30
      
      - name: 📊 Display Results
        run: |
          echo "🌐 Deployed to: ${{ steps.deploy.outputs.deployment_url }}"
          echo "⏱️ Build time: ${{ steps.deploy.outputs.build_time }}s"
          echo "🔍 Lint status: ${{ steps.deploy.outputs.lint_status }}"
```

## 🎯 Next Steps

1. ✅ Workflow is running
2. ✅ Deployment is successful
3. ✅ Site is live

### For GitHub Pages
- Enable GitHub Pages in repository settings
- Select `gh-pages` branch as source
- Configure custom domain (if using)

### Monitor Your Deployments
- Check Actions tab for workflow runs
- Review PR comments for deployment previews
- Check Slack for notifications (if configured)

## 🆘 Need Help?

- 📖 [Full Documentation](ACTION_README.md)
- 🔧 [Quick Reference](QUICK_REFERENCE.md)
- 🐛 [Issue Tracker](https://github.com/your-username/deployment-pipeline/issues)
- 💬 [Discussions](https://github.com/your-username/deployment-pipeline/discussions)

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Setup](https://docs.github.com/en/pages)
- [Netlify Documentation](https://docs.netlify.com/)
- [Vercel Documentation](https://vercel.com/docs)

---

**Ready to deploy?** Copy one of the templates above and start deploying! 🚀
