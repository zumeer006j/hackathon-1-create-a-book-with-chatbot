# Quick Start Guide: ROS 2 Nervous System Documentation

## Overview
This guide provides a quick path to get started with the ROS 2 Nervous System documentation module. It covers the essential setup and initial steps needed to build and run the Docusaurus documentation site.

## Prerequisites
- Node.js version 18 or higher
- npm or yarn package manager
- Git for version control
- A modern web browser for viewing documentation

## Installation Steps

### 1. Clone or Create the Repository
```bash
# If starting fresh with Docusaurus
npx create-docusaurus@latest website classic

# Or if working with existing repository
git clone <your-repository-url>
cd website
```

### 2. Install Dependencies
```bash
cd website
npm install
# or
yarn install
```

### 3. Initialize the Module Structure
Create the documentation directory structure for Module 1:

```bash
mkdir -p docs/module-1
```

### 4. Create the Main Module Page
Create `docs/module-1/index.md`:

```markdown
# Module 1: The Robotic Nervous System (ROS 2)

Welcome to Module 1 of the Physical AI & Humanoid Robotics course. This module introduces you to ROS 2 as the nervous system for humanoid robots and demonstrates how AI agents interface with physical control.

## Overview
In this module, you'll learn:
- The fundamentals of ROS 2 and its role in embodied intelligence
- How ROS 2 nodes communicate using topics, services, and actions
- How to bridge AI algorithm outputs to robot controllers
- How to model humanoid robots using URDF

## Chapters
1. [ROS 2 & Physical AI](./chapter-1-ros2-physical-ai.md)
2. [ROS 2 Communication Model](./chapter-2-ros2-communication-model.md)
3. [AI Agents to Robot Control](./chapter-3-ai-agents-robot-control.md)
4. [Humanoid Modeling with URDF](./chapter-4-humanoid-modeling-urdf.md)
```

### 5. Create the Four Chapter Files
Create the four chapter files in the `docs/module-1/` directory:

```bash
touch docs/module-1/chapter-1-ros2-physical-ai.md
touch docs/module-1/chapter-2-ros2-communication-model.md
touch docs/module-1/chapter-3-ai-agents-robot-control.md
touch docs/module-1/chapter-4-humanoid-modeling-urdf.md
```

### 6. Configure Sidebar Navigation
Update or create `sidebars.js` to include the new module:

```javascript
// sidebars.js
module.exports = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1/index',
        'module-1/chapter-1-ros2-physical-ai',
        'module-1/chapter-2-ros2-communication-model',
        'module-1/chapter-3-ai-agents-robot-control',
        'module-1/chapter-4-humanoid-modeling-urdf',
      ],
    },
    // Add other modules here as they are created
  ],
};
```

### 7. Run the Development Server
```bash
npm run start
# or
yarn start
```

This will start the development server at `http://localhost:3000` where you can view the documentation site.

## Development Workflow

### Creating Content
1. Edit the chapter files in `docs/module-1/` with your content
2. Use standard Markdown syntax with Docusaurus extensions
3. Test your changes in the development server
4. Use proper heading hierarchy (##, ###, etc.) for accessibility

### Adding Code Examples
Docusaurus supports syntax highlighting for many languages:

```python
# Example Python code block
import rclpy
from rclpy.node import Node

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher = self.create_publisher(String, 'topic', 10)
```

### Adding Links
Use relative links to connect between documentation pages:

```markdown
[Link to another chapter](./chapter-2-ros2-communication-model.md)
```

## Building for Production
```bash
npm run build
# or
yarn build
```

This creates a static build in the `build/` directory that can be deployed to GitHub Pages or other static hosting services.

## Deployment
If using GitHub Pages, you can use the following command:

```bash
npm run deploy
# or
yarn deploy
```

## Common Commands
- `npm run start` - Start development server
- `npm run build` - Create production build
- `npm run serve` - Serve the production build locally
- `npm run clear` - Clear the Docusaurus cache

## Troubleshooting
- If you encounter issues with the development server, try clearing the cache: `npm run clear`
- Make sure Node.js version is 18 or higher
- Check that all dependencies are properly installed with `npm install`
- Verify that file paths in links are correct and case-sensitive