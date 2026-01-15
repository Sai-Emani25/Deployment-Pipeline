# Smart Deploy - Multi-Platform Deployment Action 🚀

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-Smart%20Deploy-blue.svg?colorA=24292e&colorB=0366d6&style=flat&longCache=true&logo=github)](https://github.com/marketplace/actions/smart-deploy)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A powerful, flexible GitHub Action for deploying web projects to multiple platforms (GitHub Pages, Netlify, Vercel) with automated linting, testing, and notifications.

## ✨ Features

- 🚀 **Multi-Platform Support** - Deploy to GitHub Pages, Netlify, or Vercel
- 🔍 **Automated Quality Checks** - ESLint, testing, and code quality validation
- 📦 **Build Artifacts** - Automatic artifact creation and retention
- 💬 **Smart Notifications** - PR comments and Slack integration
- ⚡ **Performance Optimized** - Dependency caching for faster builds
- 🎨 **Highly Customizable** - 30+ configuration options
- 📊 **Detailed Outputs** - Build time, deployment URL, and status tracking

## 🚀 Quick Start

### GitHub Pages Deployment

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
    
    steps:
      - uses: your-username/smart-deploy@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          deployment_platform: github-pages
```

### Netlify Deployment

```yaml
- uses: your-username/smart-deploy@v1
  with:
    deployment_platform: netlify
    netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
    netlify_site_id: ${{ secrets.NETLIFY_SITE_ID }}
```

### Vercel Deployment

```yaml
- uses: your-username/smart-deploy@v1
  with:
    deployment_platform: vercel
    vercel_token: ${{ secrets.VERCEL_TOKEN }}
    vercel_org_id: ${{ secrets.VERCEL_ORG_ID }}
    vercel_project_id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📖 Complete Documentation

### Inputs

#### Authentication

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `github_token` | GitHub token for deployment | For GitHub Pages | - |
| `netlify_auth_token` | Netlify authentication token | For Netlify | - |
| `netlify_site_id` | Netlify site ID | For Netlify | - |
| `vercel_token` | Vercel authentication token | For Vercel | - |
| `vercel_org_id` | Vercel organization ID | For Vercel | - |
| `vercel_project_id` | Vercel project ID | For Vercel | - |

#### Platform Configuration

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `deployment_platform` | Platform: `github-pages`, `netlify`, `vercel`, or `artifact` | No | `github-pages` |
| `publish_branch` | Branch to publish to (GitHub Pages) | No | `gh-pages` |
| `cname` | Custom domain for GitHub Pages | No | - |

#### Build Configuration

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `source_dir` | Source directory containing files | No | `.` |
| `build_dir` | Build output directory | No | `dist` |
| `build_command` | Custom build command (e.g., `npm run build`) | No | - |
| `files_to_copy` | Comma-separated file patterns to copy | No | `*.html,*.css,*.js,*.json,assets/**,images/**,fonts/**,*.png,*.jpg,*.svg,*.ico` |
| `exclude_files` | Comma-separated patterns to exclude | No | `node_modules/**,.git/**,.github/**,*.md` |

#### Quality Checks

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `enable_linting` | Enable ESLint checks | No | `true` |
| `enable_tests` | Enable test execution | No | `false` |
| `lint_fail_on_error` | Fail deployment on lint errors | No | `false` |

#### Node Configuration

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `node_version` | Node.js version to use | No | `18` |
| `package_manager` | Package manager: `npm`, `yarn`, or `pnpm` | No | `npm` |

#### Notifications

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `enable_notifications` | Enable PR comment notifications | No | `true` |
| `slack_webhook` | Slack webhook URL for notifications | No | - |

#### Advanced Options

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `enable_cache` | Enable dependency caching | No | `true` |
| `create_artifact` | Create and upload build artifact | No | `true` |
| `artifact_name` | Name for the build artifact | No | `deployment-build` |
| `artifact_retention_days` | Days to retain the artifact | No | `7` |

### Outputs

| Output | Description |
|--------|-------------|
| `deployment_url` | URL where the site is deployed |
| `deployment_status` | Status of the deployment (success, failed, skipped) |
| `build_time` | Time taken to build the project (in seconds) |
| `lint_status` | Linting status (passed, failed, skipped) |
| `artifact_url` | URL to download the build artifact |

## 📝 Usage Examples

### Basic GitHub Pages Deployment

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    
    steps:
      - uses: your-username/smart-deploy@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### Advanced Configuration with Custom Domain

```yaml
- uses: your-username/smart-deploy@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    deployment_platform: github-pages
    cname: 'www.example.com'
    build_command: 'npm run build'
    enable_linting: true
    lint_fail_on_error: true
    enable_tests: true
    node_version: '20'
    package_manager: 'pnpm'
    slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

### Using Outputs

```yaml
- name: Deploy
  id: deploy
  uses: your-username/smart-deploy@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}

- name: Display Results
  run: |
    echo "Deployed to: ${{ steps.deploy.outputs.deployment_url }}"
    echo "Build time: ${{ steps.deploy.outputs.build_time }}s"
    echo "Lint status: ${{ steps.deploy.outputs.lint_status }}"
```

### Multi-Environment Deployment

```yaml
jobs:
  deploy-staging:
    if: github.ref == 'refs/heads/develop'
    steps:
      - uses: your-username/smart-deploy@v1
        with:
          deployment_platform: netlify
          netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          netlify_site_id: ${{ secrets.NETLIFY_STAGING_SITE_ID }}
  
  deploy-production:
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: your-username/smart-deploy@v1
        with:
          deployment_platform: netlify
          netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          netlify_site_id: ${{ secrets.NETLIFY_PROD_SITE_ID }}
```

## 🔧 Setup Instructions

### For GitHub Pages

1. Enable GitHub Pages in your repository settings
2. Select `gh-pages` branch as the source
3. Add the workflow file to `.github/workflows/deploy.yml`

### For Netlify

1. Create a Netlify site
2. Get your Site ID from Netlify dashboard
3. Generate an authentication token
4. Add secrets to your repository:
   - `NETLIFY_AUTH_TOKEN`
   - `NETLIFY_SITE_ID`

### For Vercel

1. Create a Vercel project
2. Get your Project ID and Organization ID
3. Generate an authentication token
4. Add secrets to your repository:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

## 🎯 Best Practices

### 1. Use Dependency Caching

```yaml
- uses: your-username/smart-deploy@v1
  with:
    enable_cache: true
    package_manager: 'npm'
```

### 2. Enable Quality Checks

```yaml
- uses: your-username/smart-deploy@v1
  with:
    enable_linting: true
    enable_tests: true
    lint_fail_on_error: true
```

### 3. Set Up Notifications

```yaml
- uses: your-username/smart-deploy@v1
  with:
    enable_notifications: true
    slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

### 4. Create Build Artifacts

```yaml
- uses: your-username/smart-deploy@v1
  with:
    create_artifact: true
    artifact_name: 'production-build'
    artifact_retention_days: 30
```

## 🐛 Troubleshooting

### Deployment Fails with "Permission Denied"

**Solution:** Ensure your workflow has the correct permissions:

```yaml
permissions:
  contents: write
  pull-requests: write
```

### Linting Errors Block Deployment

**Solution:** Set `lint_fail_on_error: false` to allow deployment with warnings:

```yaml
- uses: your-username/smart-deploy@v1
  with:
    enable_linting: true
    lint_fail_on_error: false
```

### Custom Domain Not Working

**Solution:** Ensure you've added the `cname` input and configured DNS:

```yaml
- uses: your-username/smart-deploy@v1
  with:
    cname: 'www.example.com'
```

### Build Artifacts Not Created

**Solution:** Check that `create_artifact` is enabled:

```yaml
- uses: your-username/smart-deploy@v1
  with:
    create_artifact: true
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [GitHub Actions](https://github.com/features/actions)
- Inspired by [actions/starter-workflows](https://github.com/actions/starter-workflows)
- Uses [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages)

## 📞 Support

- 📖 [Documentation](https://github.com/your-username/smart-deploy)
- 🐛 [Issue Tracker](https://github.com/your-username/smart-deploy/issues)
- 💬 [Discussions](https://github.com/your-username/smart-deploy/discussions)

---

**Made with ❤️ by the Deployment Pipeline Team**
