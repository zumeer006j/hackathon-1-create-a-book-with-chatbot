import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Tutorial',
      items: [
        'tutorial-basics/create-a-document',
        'tutorial-basics/create-a-page',
        'tutorial-basics/deploy-your-site',
      ],
    },
  ],

  // Manual sidebar for the ROS 2 Nervous System module
  module1Sidebar: [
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
  ],

  // Manual sidebar for the Digital Twin Simulation module
  module2Sidebar: [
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
  ],

  // Manual sidebar for the AI-Robot Brain module
  module3Sidebar: [
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3/index',
        'module-3/chapter-1-ai-brain-in-physical-robots',
        'module-3/chapter-2-nvidia-isaac-sim',
        'module-3/chapter-3-isaac-ros',
        'module-3/chapter-4-navigation-with-nav2',
      ],
    },
  ],

  // Manual sidebar for the Vision-Language-Action module
  module4Sidebar: [
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4-vla/index',
        {
          type: 'category',
          label: 'Fundamentals',
          items: [
            'module-4-vla/chapter-1-vla-fundamentals',
            'module-4-vla/chapter-2-vla-architectures',
          ],
        },
        {
          type: 'category',
          label: 'Applications',
          items: [
            'module-4-vla/chapter-3-vla-robotics-applications',
            'module-4-vla/chapter-4-humanoid-capstone-system',
          ],
        },
      ],
    },
  ],

  // Main sidebar for all modules
  mainSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'intro',
        'ui-upgrade-comparison',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1/index',
        {
          type: 'category',
          label: 'Core Concepts',
          items: [
            'module-1/chapter-1-ros2-physical-ai',
            'module-1/chapter-2-ros2-communication-model',
          ],
        },
        {
          type: 'category',
          label: 'Implementation',
          items: [
            'module-1/chapter-3-ai-agents-robot-control',
            'module-1/chapter-4-humanoid-modeling-urdf',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2/index',
        {
          type: 'category',
          label: 'Simulation Fundamentals',
          items: [
            'module-2/chapter-1-digital-twins-physical-ai',
            'module-2/chapter-2-physics-simulation-gazebo',
          ],
        },
        {
          type: 'category',
          label: 'Advanced Simulation',
          items: [
            'module-2/chapter-3-high-fidelity-interaction-unity',
            'module-2/chapter-4-sensor-simulation',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3/index',
        {
          type: 'category',
          label: 'AI Integration',
          items: [
            'module-3/chapter-1-ai-brain-in-physical-robots',
            'module-3/chapter-2-nvidia-isaac-sim',
          ],
        },
        {
          type: 'category',
          label: 'Navigation & Control',
          items: [
            'module-3/chapter-3-isaac-ros',
            'module-3/chapter-4-navigation-with-nav2',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4-vla/index',
        {
          type: 'category',
          label: 'Fundamentals',
          items: [
            'module-4-vla/chapter-1-vla-fundamentals',
            'module-4-vla/chapter-2-vla-architectures',
          ],
        },
        {
          type: 'category',
          label: 'Applications',
          items: [
            'module-4-vla/chapter-3-vla-robotics-applications',
            'module-4-vla/chapter-4-humanoid-capstone-system',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
