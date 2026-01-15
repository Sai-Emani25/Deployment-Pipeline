# Contributing to Smart Deploy 🚀

Thank you for your interest in contributing to Smart Deploy! We welcome contributions from the community.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 📜 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Standards

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

**When submitting a bug report, include:**

- A clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Your environment (OS, Node version, etc.)
- Relevant logs or screenshots
- Minimal workflow example that demonstrates the issue

**Example:**

```markdown
**Description:** Deployment fails when using custom build command

**Steps to Reproduce:**
1. Create workflow with custom build command
2. Run the workflow
3. See error in logs

**Expected:** Build should complete successfully
**Actual:** Build fails with error "command not found"

**Environment:**
- OS: Ubuntu 22.04
- Node: 18.x
- Action version: v1.0.0

**Workflow:**
\`\`\`yaml
- uses: your-username/smart-deploy@v1
  with:
    build_command: 'npm run custom-build'
\`\`\`
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues.

**When suggesting an enhancement, include:**

- A clear and descriptive title
- Detailed description of the proposed feature
- Why this enhancement would be useful
- Possible implementation approach
- Examples of how it would be used

### Pull Requests

We actively welcome your pull requests!

1. Fork the repo and create your branch from `main`
2. Make your changes
3. Add or update tests as needed
4. Update documentation
5. Ensure tests pass
6. Submit your pull request

## 🛠️ Development Setup

### Prerequisites

- Git
- Node.js 18 or higher
- A GitHub account

### Setup Steps

1. **Fork and Clone**

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR-USERNAME/smart-deploy.git
cd smart-deploy
```

2. **Create a Branch**

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Or a bugfix branch
git checkout -b fix/bug-description
```

3. **Make Changes**

Edit the files as needed. Key files:
- `action.yml` - Action definition
- `.github/workflows/` - Workflow examples
- `README.md` - Documentation

4. **Test Your Changes**

Create a test repository and workflow to test your changes:

```yaml
# .github/workflows/test.yml
name: Test Changes

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: YOUR-USERNAME/smart-deploy@your-branch
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

## 🔄 Pull Request Process

### Before Submitting

- [ ] Code follows the project's style guidelines
- [ ] Self-review of your code completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated and passing
- [ ] Workflow examples updated if needed

### PR Title Format

Use conventional commits format:

```
feat: add support for custom domains
fix: resolve deployment timeout issue
docs: update README with new examples
chore: update dependencies
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature causing existing functionality to change)
- [ ] Documentation update

## Testing
Describe the tests you ran and how to reproduce

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where needed
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing tests pass locally

## Related Issues
Fixes #(issue number)
```

### Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, a maintainer will merge your PR
4. Your contribution will be included in the next release!

## 📝 Coding Standards

### YAML Style

```yaml
# Use 2 spaces for indentation
name: 'Action Name'

# Use single quotes for strings
description: 'Action description'

# Add comments for complex logic
inputs:
  example_input:
    description: 'Clear description of what this does'
    required: false
    default: 'sensible-default'
```

### Shell Scripts

```bash
# Use bash for shell scripts
shell: bash

# Add error handling
set -e

# Use meaningful variable names
BUILD_DIR="${{ inputs.build_dir }}"

# Add comments for complex operations
# Copy files while excluding patterns
for pattern in "${FILES[@]}"; do
  # ... implementation
done
```

### Documentation

- Use clear, concise language
- Include code examples
- Add emojis for visual appeal (but don't overuse)
- Keep line length under 100 characters
- Use proper markdown formatting

## 🧪 Testing

### Manual Testing

1. Create a test repository
2. Add a workflow using your changes
3. Test different configurations:
   - Different platforms (GitHub Pages, Netlify, Vercel)
   - Different package managers (npm, yarn, pnpm)
   - With and without linting
   - With and without custom build commands

### Test Cases to Cover

- ✅ Basic deployment works
- ✅ Linting integration works
- ✅ Custom build commands execute
- ✅ File patterns copy correctly
- ✅ Notifications are sent
- ✅ Artifacts are created
- ✅ Error handling works properly
- ✅ All outputs are set correctly

### Automated Testing

We're working on adding automated tests. Contributions welcome!

## 📚 Documentation

### What to Document

- New features and how to use them
- Changes to existing features
- New configuration options
- Breaking changes
- Migration guides for breaking changes

### Where to Update

- `README.md` - Main documentation
- `ACTION_README.md` - Marketplace documentation
- `CHANGELOG.md` - Version history
- `.github/workflows/examples/` - Example workflows
- Inline comments in `action.yml`

### Documentation Style

```markdown
# Use clear headings

## Features

- Use bullet points for lists
- Include code examples
- Add emojis for visual appeal ✨

### Code Examples

\`\`\`yaml
# Always include comments in examples
- uses: your-username/smart-deploy@v1
  with:
    # Explain what this does
    github_token: ${{ secrets.GITHUB_TOKEN }}
\`\`\`

**Note:** Use bold for important notes
```

## 🏷️ Versioning

We use [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible API changes
- **MINOR** version for new functionality (backward compatible)
- **PATCH** version for bug fixes (backward compatible)

## 🎯 Areas for Contribution

We especially welcome contributions in these areas:

### High Priority

- 🧪 Automated testing framework
- 📊 Performance benchmarks
- 🌐 Additional deployment platforms (AWS S3, Firebase, etc.)
- 🔄 Deployment rollback capabilities

### Medium Priority

- 📸 Visual regression testing
- 🔍 Advanced linting options
- 📦 Build optimization features
- 🎨 Custom notification templates

### Documentation

- 📝 More usage examples
- 🎥 Video tutorials
- 📖 Blog posts and guides
- 🌍 Translations

## 💡 Getting Help

- 📖 Read the [documentation](README.md)
- 💬 Join [Discussions](https://github.com/your-username/smart-deploy/discussions)
- 🐛 Check [existing issues](https://github.com/your-username/smart-deploy/issues)
- 📧 Contact maintainers

## 🙏 Recognition

Contributors will be:
- Listed in release notes
- Mentioned in the README
- Given credit in commit messages

Thank you for contributing to Smart Deploy! 🚀

---

**Questions?** Open an issue or start a discussion. We're here to help!
