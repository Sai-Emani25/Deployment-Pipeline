# Smart Deploy - Quick Reference Guide

## 🚀 Installation

### In Your Workflow File

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
```

## 📋 Common Configurations

### GitHub Pages (Basic)

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    deployment_platform: github-pages
```

### GitHub Pages (Custom Domain)

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    deployment_platform: github-pages
    cname: 'www.example.com'
```

### Netlify

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    deployment_platform: netlify
    netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}
    netlify_site_id: ${{ secrets.NETLIFY_SITE_ID }}
```

### Vercel

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    deployment_platform: vercel
    vercel_token: ${{ secrets.VERCEL_TOKEN }}
    vercel_org_id: ${{ secrets.VERCEL_ORG_ID }}
    vercel_project_id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 🔧 Essential Inputs

| Input | Values | Default |
|-------|--------|---------|
| `deployment_platform` | `github-pages`, `netlify`, `vercel`, `artifact` | `github-pages` |
| `enable_linting` | `true`, `false` | `true` |
| `enable_tests` | `true`, `false` | `false` |
| `package_manager` | `npm`, `yarn`, `pnpm` | `npm` |
| `node_version` | `14`, `16`, `18`, `20` | `18` |

## 📊 Outputs

```yaml
- name: Deploy
  id: deploy
  uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}

- name: Show Results
  run: |
    echo "URL: ${{ steps.deploy.outputs.deployment_url }}"
    echo "Time: ${{ steps.deploy.outputs.build_time }}s"
    echo "Lint: ${{ steps.deploy.outputs.lint_status }}"
```

## 🎯 Common Patterns

### With Custom Build

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    build_command: 'npm run build'
    build_dir: 'dist'
```

### With Linting (Strict)

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    enable_linting: true
    lint_fail_on_error: true
```

### With Notifications

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    enable_notifications: true
    slack_webhook: ${{ secrets.SLACK_WEBHOOK }}
```

### With Artifacts

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    create_artifact: true
    artifact_name: 'production-build'
    artifact_retention_days: 30
```

### Using pnpm

```yaml
- uses: your-username/deployment-pipeline@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    package_manager: 'pnpm'
    enable_cache: true
```

## 🔑 Required Secrets

### For GitHub Pages
- `GITHUB_TOKEN` (automatically provided)

### For Netlify
- `NETLIFY_AUTH_TOKEN`
- `NETLIFY_SITE_ID`

### For Vercel
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Optional
- `SLACK_WEBHOOK` (for Slack notifications)

## 🛠️ Troubleshooting

### Permission Denied

```yaml
permissions:
  contents: write
  pull-requests: write
```

### Linting Blocks Deployment

```yaml
lint_fail_on_error: false
```

### Custom Domain Not Working

```yaml
cname: 'www.example.com'
```

And configure DNS:
```
CNAME record: www -> your-username.github.io
```

### Build Fails

```yaml
build_command: 'npm run build'
files_to_copy: 'dist/**'
```

## 📚 Full Documentation

- [Complete Action Documentation](ACTION_README.md)
- [Publishing Guide](PUBLISHING_GUIDE.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## 💡 Tips

1. **Pin to specific version** for production: `@v1.0.0`
2. **Use major version** for auto-updates: `@v1`
3. **Enable caching** for faster builds
4. **Create artifacts** for debugging
5. **Enable notifications** for team awareness

## 🔗 Quick Links

- [GitHub Marketplace](https://github.com/marketplace)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Issue Tracker](https://github.com/your-username/deployment-pipeline/issues)
