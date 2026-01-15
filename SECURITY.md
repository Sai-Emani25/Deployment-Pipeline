# Security Policy

## Supported Versions

We release patches for security vulnerabilities. The following versions are currently supported:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Smart Deploy seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### How to Report

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to: [your-email@example.com]

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

### What to Include

Please include the following information in your report:

- Type of issue (e.g., buffer overflow, SQL injection, cross-site scripting, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### What to Expect

- We will acknowledge receipt of your vulnerability report
- We will confirm the vulnerability and determine its impact
- We will release a fix as soon as possible depending on complexity
- We will notify you when the fix is released
- We will credit you in the release notes (unless you prefer to remain anonymous)

## Security Best Practices for Users

When using Smart Deploy in your workflows:

### 1. Protect Your Secrets

- Never commit secrets to your repository
- Use GitHub Secrets for sensitive data
- Rotate tokens regularly

```yaml
# ✅ Good
- uses: your-username/smart-deploy@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    netlify_auth_token: ${{ secrets.NETLIFY_AUTH_TOKEN }}

# ❌ Bad
- uses: your-username/smart-deploy@v1
  with:
    github_token: "ghp_xxxxxxxxxxxx"  # Never do this!
```

### 2. Use Specific Version Tags

- Pin to specific versions for production
- Test updates in a staging environment first

```yaml
# ✅ Good - Specific version
- uses: your-username/smart-deploy@v1.0.0

# ⚠️ Acceptable - Major version (gets updates)
- uses: your-username/smart-deploy@v1

# ❌ Risky - Always gets latest
- uses: your-username/smart-deploy@main
```

### 3. Minimal Permissions

- Grant only necessary permissions
- Use read-only tokens when possible

```yaml
permissions:
  contents: write        # Only if deploying to GitHub Pages
  pull-requests: write   # Only if using PR comments
```

### 4. Review Workflow Logs

- Regularly check workflow logs for suspicious activity
- Monitor deployment notifications
- Set up alerts for failed deployments

### 5. Keep Dependencies Updated

- Enable Dependabot for automatic updates
- Review and test updates promptly
- Monitor security advisories

## Known Security Considerations

### 1. Third-Party Deployment Platforms

When deploying to Netlify or Vercel:
- Tokens have broad access to your account
- Use separate tokens for different projects when possible
- Regularly audit token usage

### 2. Build Artifacts

- Artifacts may contain sensitive information
- Set appropriate retention periods
- Don't include secrets in build output

### 3. Custom Build Commands

- Validate custom build commands carefully
- Avoid running untrusted code
- Review commands in pull requests

## Security Updates

We will announce security updates through:
- GitHub Security Advisories
- Release notes
- Repository notifications

Subscribe to repository notifications to stay informed.

## Compliance

This action is designed to be used in compliance with:
- GitHub's Terms of Service
- GitHub Actions usage limits
- Deployment platform terms of service

## Contact

For security-related questions or concerns:
- Email: [your-email@example.com]
- Security Advisory: [GitHub Security Advisory](https://github.com/your-username/smart-deploy/security/advisories)

## Acknowledgments

We appreciate the security research community's efforts in responsibly disclosing vulnerabilities. Contributors who report valid security issues will be acknowledged in our release notes (with permission).

---

**Last Updated:** January 15, 2026
