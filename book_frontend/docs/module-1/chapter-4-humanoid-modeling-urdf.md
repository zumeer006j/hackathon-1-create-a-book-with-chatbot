# Chapter 4: Humanoid Modeling with URDF

## Learning Objectives
- Understand the purpose and structure of Unified Robot Description Format (URDF)
- Learn about the components of humanoid robot models: links, joints, sensors, and actuators
- Explore the role of URDF in simulation and control of humanoid robots
- Create and modify URDF files for humanoid robot representations

## Purpose of URDF

Unified Robot Description Format (URDF) is an XML-based format used to describe robot models in ROS. For humanoid robotics, URDF serves several critical purposes:

### Robot Representation
- Defines the physical structure of the robot
- Specifies kinematic relationships between body parts
- Describes geometric and visual properties
- Documents inertial properties for dynamics simulation

### Simulation Foundation
- Enables physics-based simulation in tools like Gazebo
- Provides collision detection models
- Supports sensor simulation
- Facilitates robot behavior testing in virtual environments

### Control System Integration
- Defines joint limits and properties for safety
- Provides kinematic models for motion planning
- Supports inverse kinematics calculations
- Enables robot state estimation and feedback control

## Links, Joints, Sensors, and Actuators

### Links
Links represent rigid parts of the robot and contain:

**Physical Properties:**
- **Visual**: How the link appears in simulation and visualization
- **Collision**: How the link interacts in collision detection
- **Inertial**: Mass, center of mass, and inertia tensor for dynamics

**Example Link Definition:**
```xml
<link name="torso">
  <visual>
    <geometry>
      <cylinder radius="0.1" length="0.5"/>
    </geometry>
    <material name="blue">
      <color rgba="0 0 1 1"/>
    </material>
  </visual>
  <collision>
    <geometry>
      <cylinder radius="0.1" length="0.5"/>
    </geometry>
  </collision>
  <inertial>
    <mass value="5.0"/>
    <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
  </inertial>
</link>
```

### Joints
Joints define connections between links and specify their movement:

**Joint Types:**
- **Fixed**: No movement (welded connection)
- **Revolute**: Rotational movement around an axis
- **Prismatic**: Linear movement along an axis
- **Continuous**: Unlimited rotational movement
- **Floating**: 6-DOF movement (for base)
- **Planar**: Movement in a plane

**Example Joint Definition:**
```xml
<joint name="torso_head_joint" type="revolute">
  <parent link="torso"/>
  <child link="head"/>
  <origin xyz="0 0 0.3" rpy="0 0 0"/>
  <axis xyz="0 1 0"/>
  <limit lower="-1.57" upper="1.57" effort="100" velocity="3"/>
</joint>
```

### Sensors
Sensors in URDF define perception capabilities:

**Common Sensor Types:**
- **Camera**: Visual sensors with RGB, depth, or stereo capabilities
- **IMU**: Inertial measurement units for orientation and acceleration
- **LIDAR**: Range sensors for environment mapping
- **Force/Torque**: Sensors for contact detection
- **GPS**: Position sensors for outdoor navigation

### Actuators
Actuators define the robot's ability to apply forces and torques:

**Actuator Properties:**
- **Effort Limits**: Maximum force/torque that can be applied
- **Velocity Limits**: Maximum speed of joint movement
- **Position Limits**: Range of motion constraints
- **Gear Ratios**: Mechanical advantage considerations

## Role of URDF in Simulation and Control

### Simulation Benefits
- **Physics Accuracy**: Proper inertial properties enable realistic simulation
- **Collision Detection**: Collision models prevent parts from passing through each other
- **Sensor Simulation**: Provides realistic sensor data for algorithm testing
- **Environment Interaction**: Enables robot-environment physics simulation

### Control System Integration
- **Kinematic Models**: Forward and inverse kinematics calculations
- **Dynamics Models**: Motion planning with dynamic constraints
- **Visualization**: Robot state visualization in RViz
- **Calibration**: Joint offset and parameter configuration

### Example Full URDF Structure for Humanoid
```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base link -->
  <link name="base_link">
    <inertial>
      <mass value="10.0"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="1.0" ixy="0" ixz="0" iyy="1.0" iyz="0" izz="1.0"/>
    </inertial>
  </link>

  <!-- Torso -->
  <link name="torso">
    <visual>
      <geometry>
        <cylinder radius="0.1" length="0.5"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder radius="0.1" length="0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Joint connecting base to torso -->
  <joint name="base_torso_joint" type="fixed">
    <parent link="base_link"/>
    <child link="torso"/>
    <origin xyz="0 0 0.25" rpy="0 0 0"/>
  </joint>

  <!-- Additional links and joints would follow... -->
</robot>
```

## Best Practices for Humanoid URDF Models

### Structural Organization
- Start with a base link and build the kinematic tree
- Use consistent naming conventions
- Group related components logically
- Maintain a proper kinematic chain

### Physical Accuracy
- Use realistic mass and inertial properties
- Include appropriate joint limits
- Model collision geometry appropriately
- Validate with known physical properties

### Simulation Considerations
- Balance detail with performance
- Use simplified collision models where possible
- Include damping coefficients for realistic behavior
- Add transmission elements for actuator modeling

## Summary
URDF is fundamental to humanoid robotics in ROS, providing the necessary representation for both simulation and control. By properly defining links, joints, sensors, and actuators, URDF enables accurate modeling of humanoid robots that can be used for simulation, visualization, and control system development.

## Next Steps
Congratulations! You've completed Module 1: The Robotic Nervous System (ROS 2). You now understand:
- ROS 2 fundamentals and its role in embodied intelligence
- Communication patterns in ROS 2
- How to bridge AI agents to robot control
- Humanoid robot modeling with URDF

Return to the [Module 1 Index](./index.md) or explore other modules in the course.