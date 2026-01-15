# Smart Deploy - Deployment Pipeline 🚀

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-Smart%20Deploy-blue.svg?colorA=24292e&colorB=0366d6&style=flat&longCache=true&logo=github)](https://github.com/marketplace/actions/smart-deploy)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A powerful, multi-platform deployment pipeline that can be used as a **GitHub Action extension** or as a standalone deployment demo. Deploy to GitHub Pages, Netlify, or Vercel with automated linting, testing, and notifications.

## 🎯 What's Included

This repository contains:

1. **🚀 Reusable GitHub Action** - A production-ready action you can publish to GitHub Marketplace
2. **🎨 Beautiful Demo Website** - A modern web app showcasing the deployment pipeline
3. **📚 Complete Documentation** - Everything you need to use or publish the action
4. **📝 Example Workflows** - Ready-to-use templates for different platforms

## ✨ Features

### As a GitHub Action Extension

- 🚀 **Multi-Platform Support** - Deploy to GitHub Pages, Netlify, or Vercel
- 🔍 **Automated Quality Checks** - ESLint and testing integration
- 📦 **Build Artifacts** - Automatic artifact creation and retention
- 💬 **Smart Notifications** - PR comments and Slack integration
- ⚡ **Performance Optimized** - Dependency caching for faster builds
- 🎨 **Highly Customizable** - 30+ configuration options

### As a Demo Application

- ✅ **Automated Deployment** - Push to main branch and deploy automatically
- 🔍 **Code Linting** - ESLint checks code quality before deployment
- 🎨 **Modern UI** - Beautiful glassmorphism design with smooth animations
- 📊 **Pipeline Visualization** - See your deployment status in real-time
- 🌐 **GitHub Actions** - Powered by GitHub Actions for reliable CI/CD

## 🚀 Quick Start

### Option 1: Use as a GitHub Action (Recommended)

Use this action in your own repositories:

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
      pull-requests: write
    
    steps:
      - uses: your-username/deployment-pipeline@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          deployment_platform: github-pages
```

📖 **See [ACTION_README.md](ACTION_README.md) for complete action documentation**

### Option 2: Run the Demo Locally

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Deployment Pipeline"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run linting**
   ```bash
   npm run lint
   ```

4. **Start local server**
   ```bash
   npm start
   ```
   This will open the demo site at `http://localhost:8080`

### Option 3: Deploy the Demo to GitHub Pages

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select `gh-pages` branch as the source
   - Save the settings

3. **Automatic Deployment**
   - Every push to `main` branch triggers the workflow
   - ESLint checks run first
   - If linting passes, the site is built and deployed
   - Your site will be live at `https://<username>.github.io/<repo-name>/`

## 📁 Project Structure

```
Deployment Pipeline/
├── .github/
│   └── workflows/
│       ├── deploy.yml              # Main deployment workflow
│       └── examples/               # Example workflows for different platforms
│           ├── github-pages-simple.yml
│           ├── github-pages-advanced.yml
│           ├── netlify-deployment.yml
│           ├── vercel-deployment.yml
│           └── multi-platform.yml
├── action.yml                      # GitHub Action definition (for marketplace)
├── index.html                      # Demo website HTML
├── styles.css                      # Demo website styling
├── script.js                       # Demo website JavaScript
├── .eslintrc.json                  # ESLint configuration
├── package.json                    # Node.js dependencies
├── README.md                       # This file
├── ACTION_README.md                # Action documentation (for marketplace)
├── PUBLISHING_GUIDE.md             # How to publish to marketplace
├── CONTRIBUTING.md                 # Contribution guidelines
├── CHANGELOG.md                    # Version history
├── SECURITY.md                     # Security policy
└── LICENSE                         # MIT License
```

## 📖 Documentation

- **[ACTION_README.md](ACTION_README.md)** - Complete action documentation with all inputs, outputs, and examples
- **[PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md)** - Step-by-step guide to publish this action to GitHub Marketplace
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - How to contribute to this project
- **[SECURITY.md](SECURITY.md)** - Security policy and best practices
- **[CHANGELOG.md](CHANGELOG.md)** - Version history and release notes

## 🎯 Use Cases

### 1. Deploy to GitHub Pages

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    deployment_platform: github-pages
    cname: 'www.example.com'  # Optional custom domain
```

### 2. Deploy to Netlify

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    deployment_platform: netlify
    netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
    netlify_site_id: ${{ secrets.NETLIFY_SITE_ID }}
```

### 3. Deploy to Vercel

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    deployment_platform: vercel
    vercel_token: ${{ secrets.VERCEL_TOKEN }}
    vercel_org_id: ${{ secrets.VERCEL_ORG_ID }}
    vercel_project_id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### 4. Advanced Configuration

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    deployment_platform: github-pages
    build_command: 'npm run build'
    enable_linting: true
    lint_fail_on_error: true
    enable_tests: true
    enable_notifications: true
    slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
    create_artifact: true
    package_manager: 'pnpm'
```

## 🔧 Configuration Options

The action supports 30+ configuration options including:

- **Deployment Platforms**: GitHub Pages, Netlify, Vercel, or artifact-only
- **Quality Checks**: ESLint, testing, custom build commands
- **Package Managers**: npm, yarn, pnpm
- **Notifications**: PR comments, Slack webhooks
- **Performance**: Dependency caching, build artifacts
- **Customization**: File patterns, custom domains, build directories

📖 **See [ACTION_README.md](ACTION_README.md) for complete configuration reference**

## 📢 Publishing to GitHub Marketplace

Want to publish this action to the GitHub Marketplace?

1. Read the **[PUBLISHING_GUIDE.md](PUBLISHING_GUIDE.md)** for detailed instructions
2. Update the branding and metadata in `action.yml`
3. Create a release with a version tag (e.g., `v1.0.0`)
4. Enable marketplace publishing in repository settings
5. Your action will be available at `https://github.com/marketplace/actions/your-action-name`

## 🎨 Demo Website Customization

### Modify Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --dark-bg: #0a0e27;
    /* ... more variables */
}
```

### Add More Linting Rules

Edit `.eslintrc.json` to add custom ESLint rules.

### Customize Deployment

Modify `.github/workflows/deploy.yml` to change deployment behavior.

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on:

- How to report bugs
- How to suggest enhancements
- Development setup
- Pull request process
- Coding standards

## 🔒 Security

Please read [SECURITY.md](SECURITY.md) for:

- Reporting vulnerabilities
- Security best practices
- Supported versions
- Known security considerations

## 📝 Examples

Check out the `.github/workflows/examples/` directory for ready-to-use workflow examples:

- **github-pages-simple.yml** - Basic GitHub Pages deployment
- **github-pages-advanced.yml** - Advanced configuration with all options
- **netlify-deployment.yml** - Netlify deployment
- **vercel-deployment.yml** - Vercel deployment
- **multi-platform.yml** - Deploy to multiple platforms

## 🔗 Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Actions Starter Workflows](https://github.com/actions/starter-workflows)
- [GitHub Marketplace](https://github.com/marketplace?type=actions)
- [ESLint Documentation](https://eslint.org/docs/latest/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [GitHub Actions](https://github.com/features/actions)
- Inspired by [actions/starter-workflows](https://github.com/actions/starter-workflows)
- Uses [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages)

## 📞 Support

- 📖 [Documentation](ACTION_README.md)
- 🐛 [Issue Tracker](https://github.com/your-username/deployment-pipeline/issues)
- 💬 [Discussions](https://github.com/your-username/deployment-pipeline/discussions)
- 📧 Contact: [your-email@example.com]

---

**Made with ❤️ by the Deployment Pipeline Team**

**Ready to deploy?** Start using this action in your projects today! 🚀
