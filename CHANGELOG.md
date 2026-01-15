# Changelog

All notable changes to the Smart Deploy action will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned Features
- Support for more deployment platforms (AWS S3, Azure, Firebase)
- Automated performance testing
- Visual regression testing integration
- Deployment rollback capabilities

## [1.0.0] - 2026-01-15

### Added
- 🚀 Multi-platform deployment support (GitHub Pages, Netlify, Vercel)
- 🔍 Automated ESLint code quality checks
- 🧪 Optional test execution before deployment
- 📦 Automatic build artifact creation and upload
- 💬 Pull request comment notifications
- 📢 Slack webhook integration for deployment notifications
- ⚡ Dependency caching for faster builds
- 🎯 Support for multiple package managers (npm, yarn, pnpm)
- 🔧 Customizable build commands
- 📁 Flexible file pattern matching for deployment
- 🌐 Custom domain support for GitHub Pages
- ⏱️ Build time tracking and reporting
- 📊 Comprehensive output variables (deployment URL, status, build time, etc.)

### Features

#### Deployment Platforms
- GitHub Pages with custom domain support
- Netlify with production deployment
- Vercel with production deployment
- Artifact-only mode for manual deployment

#### Quality Checks
- ESLint integration with configurable error handling
- Test execution support
- Lint status reporting in outputs

#### Build Configuration
- Custom source and build directories
- File pattern inclusion/exclusion
- Custom build command execution
- Multiple package manager support

#### Notifications
- Automated PR comment with deployment preview
- Slack webhook notifications
- Detailed deployment status reporting

#### Performance
- Dependency caching for npm, yarn, and pnpm
- Optimized file copying with pattern matching
- Build time measurement and reporting

### Documentation
- Comprehensive README with all features and examples
- Publishing guide for GitHub Marketplace
- Multiple workflow examples for different platforms
- Troubleshooting guide

### Security
- Input validation for all platforms
- Secure secret handling
- Minimal required permissions

## [0.1.0] - 2026-01-14

### Added
- Initial development version
- Basic GitHub Pages deployment
- Simple linting support

---

## Version History

### How to Read This Changelog

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security vulnerability fixes

### Semantic Versioning

- **Major version (X.0.0)** - Breaking changes
- **Minor version (0.X.0)** - New features, backward compatible
- **Patch version (0.0.X)** - Bug fixes, backward compatible

---

[Unreleased]: https://github.com/your-username/smart-deploy/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/your-username/smart-deploy/releases/tag/v1.0.0
[0.1.0]: https://github.com/your-username/smart-deploy/releases/tag/v0.1.0
