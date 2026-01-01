# Quick Start Guide: Digital Twin Simulation for Physical AI & Humanoid Robotics

## Overview
This guide provides a quick path to get started with the Digital Twin Simulation module. It covers the essential setup and initial steps needed to build and run the Docusaurus documentation site covering Gazebo and Unity simulation approaches.

## Prerequisites
- Node.js version 18 or higher
- npm or yarn package manager
- Git for version control
- A modern web browser for viewing documentation
- Basic understanding of robotics simulation concepts (helpful but not required)

## Installation Steps

### 1. Navigate to the Documentation Directory
```bash
cd book_frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Initialize the Module Structure
Create the documentation directory structure for Module 2:

```bash
mkdir -p docs/module-2
```

### 4. Create the Main Module Page
Create `docs/module-2/index.md`:

```markdown
# Module 2: The Digital Twin (Gazebo & Unity)

Welcome to Module 2 of the Physical AI & Humanoid Robotics course. This module introduces you to digital twin simulation using Gazebo for physics-based simulation and Unity for high-fidelity interaction, with comprehensive sensor modeling for humanoid robots.

## Overview
In this module, you'll learn:
- The fundamentals of digital twins in Physical AI
- How to use Gazebo for physics simulation with gravity, collisions, and dynamics
- How to create high-fidelity interactions with Unity
- How to simulate various sensors with realistic noise and latency

## Chapters
1. [Digital Twins in Physical AI](./chapter-1-digital-twins-physical-ai.md)
2. [Physics Simulation with Gazebo](./chapter-2-physics-simulation-gazebo.md)
3. [High-Fidelity Interaction with Unity](./chapter-3-high-fidelity-interaction-unity.md)
4. [Sensor Simulation](./chapter-4-sensor-simulation.md)
```

### 5. Create the Four Chapter Files
Create the four chapter files in the `docs/module-2/` directory:

```bash
touch docs/module-2/chapter-1-digital-twins-physical-ai.md
touch docs/module-2/chapter-2-physics-simulation-gazebo.md
touch docs/module-2/chapter-3-high-fidelity-interaction-unity.md
touch docs/module-2/chapter-4-sensor-simulation.md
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
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2/index',
        'module-2/chapter-1-digital-twins-physical-ai',
        'module-2/chapter-2-physics-simulation-gazebo',
        'module-2/chapter-3-high-fidelity-interaction-unity',
        'module-2/chapter-4-sensor-simulation',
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
1. Edit the chapter files in `docs/module-2/` with your content
2. Use standard Markdown syntax with Docusaurus extensions
3. Test your changes in the development server
4. Use proper heading hierarchy (##, ###, etc.) for accessibility

### Adding Code Examples
Docusaurus supports syntax highlighting for many languages:

```python
# Example Python code block for ROS/Gazebo integration
import rospy
from gazebo_msgs.srv import SpawnModel

def spawn_robot_in_gazebo():
    rospy.wait_for_service('/gazebo/spawn_sdf_model')
    spawn_model = rospy.ServiceProxy('/gazebo/spawn_sdf_model', SpawnModel)
    # Implementation details...
```

### Adding Links
Use relative links to connect between documentation pages:

```markdown
[Link to another chapter](./chapter-2-physics-simulation-gazebo.md)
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

## Next Steps
After completing the basic setup, you can:
1. Begin adding content to the four chapters
2. Implement the detailed concepts of digital twins, Gazebo physics, Unity rendering, and sensor simulation
3. Test the navigation and cross-references between chapters
4. Validate the content meets the educational objectives for AI engineers and CS graduates