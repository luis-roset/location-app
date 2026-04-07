# 📍 Coordinate Tracker

A simple, elegant web application that displays your current geographic coordinates using the browser's Geolocation API.

![Coordinate Tracker](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🌟 Features

- **Real-time Location**: Get your current latitude and longitude coordinates
- **High Accuracy**: Uses the browser's high-accuracy mode for precise location data
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations
- **Privacy-Focused**: No data is stored or transmitted - everything runs in your browser
- **Error Handling**: Clear error messages for permission issues or unavailable location services

## 🚀 Quick Start

### View Live Demo

Simply open `index.html` in your web browser, or visit the GitHub Pages deployment (if configured).

### Local Development

1. Clone this repository:
```bash
git clone https://github.com/yourusername/coordinate-tracker.git
cd coordinate-tracker
```

2. Open `index.html` in your browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

3. Allow location permissions when prompted

## 📁 Project Structure

```
coordinate-tracker/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── app.js             # JavaScript functionality
├── .bob/              # Agent configuration
│   ├── agents.json    # Agent definitions and workflows
│   └── agent-prompts.md # Agent-specific guidelines
└── README.md          # This file
```

## 🤖 Agent-Based Management

This project uses an agent-based approach for maintenance and development. Five specialized agents manage different aspects of the application:

### Available Agents

1. **Frontend Developer Agent** - Handles UI/UX and JavaScript functionality
2. **DevOps Agent** - Manages deployment and CI/CD
3. **Documentation Agent** - Maintains all documentation
4. **Security Agent** - Ensures security and privacy compliance
5. **Testing Agent** - Manages quality assurance and testing

### Agent Configuration

All agent definitions are stored in `.bob/agents.json`, which includes:
- Agent capabilities and responsibilities
- File ownership mapping
- Predefined workflows for common tasks

For detailed agent guidelines, see [`.bob/agent-prompts.md`](.bob/agent-prompts.md).

### Using Agents

To work with agents, reference the appropriate agent based on your task:

```bash
# Example: Request frontend changes
"Frontend Developer Agent: Add a map view feature"

# Example: Deploy updates
"DevOps Agent: Deploy to GitHub Pages"

# Example: Update documentation
"Documentation Agent: Add API documentation"
```

## 🛠️ Development

### Prerequisites

- Modern web browser with Geolocation API support
- HTTPS connection (required for geolocation in production)

### Making Changes

1. **Frontend Changes**: Edit `index.html`, `styles.css`, or `app.js`
2. **Test Locally**: Open in browser and verify functionality
3. **Update Documentation**: Keep README.md current
4. **Commit Changes**: Use clear, descriptive commit messages

### Workflow Examples

#### Adding a New Feature
1. Documentation Agent: Document requirements
2. Frontend Developer Agent: Implement feature
3. Testing Agent: Test implementation
4. Security Agent: Security review
5. DevOps Agent: Deploy to production
6. Documentation Agent: Update docs

#### Fixing a Bug
1. Testing Agent: Reproduce and document
2. Frontend Developer Agent: Fix the bug
3. Testing Agent: Verify fix
4. DevOps Agent: Deploy fix

## 🔒 Privacy & Security

- **No Data Storage**: Your location is never stored or transmitted
- **Browser-Only**: All processing happens in your browser
- **Permission-Based**: Requires explicit user permission
- **HTTPS Required**: Secure connection for production deployment
- **No Tracking**: No analytics or tracking scripts

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Usage

The app is fully responsive and works great on mobile devices. Make sure to:
1. Enable location services on your device
2. Grant browser permission to access location
3. Use HTTPS connection for best results

## 🚀 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select source branch (usually `main`)
4. Your app will be available at `https://yourusername.github.io/coordinate-tracker/`

### Other Hosting

Simply upload all files to any static hosting service:
- Netlify
- Vercel
- AWS S3
- Any web server

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit with clear messages (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Contribution Guidelines

- Follow existing code style
- Test on multiple browsers
- Update documentation
- Ensure accessibility
- Consider mobile users

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with vanilla JavaScript (no frameworks required!)
- Uses the browser's native Geolocation API
- Inspired by the need for simple, privacy-focused location tools

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Note**: This app requires HTTPS in production environments due to browser security requirements for the Geolocation API.