# Chapter 2: ROS 2 Communication Model

## Learning Objectives
- Understand the fundamental communication patterns in ROS 2: nodes, topics, services, and actions
- Compare publish/subscribe vs request/response communication patterns
- Explain Quality of Service (QoS) profiles and their impact on real-time constraints
- Apply appropriate communication patterns to different robotics scenarios

## Nodes, Topics, Services, and Actions

ROS 2 communication is built around several fundamental patterns that enable nodes (processes) to exchange information:

### Nodes
A node is a process that performs computation and communicates with other nodes. Nodes are the basic execution units in ROS 2 and typically:
- Contain the robot application logic
- Communicate with other nodes via topics, services, or actions
- Are organized within namespaces for better organization
- Can be implemented in different programming languages using client libraries

### Topics - Publish/Subscribe Pattern
Topics use a publish/subscribe communication model:
- Publishers send messages to topics
- Subscribers receive messages from topics
- Multiple publishers and subscribers can use the same topic
- Communication is asynchronous and decoupled
- Ideal for sensor data streams, status updates, and continuous data flow

Example use cases:
- Camera image streams
- Sensor readings (IMU, LIDAR, encoders)
- Robot state broadcasts
- Control command streams

### Services - Request/Response Pattern
Services use a synchronous request/response model:
- Client sends a request to a service
- Server processes the request and sends back a response
- Communication is synchronous and blocking
- Ideal for operations that require confirmation or specific results

Example use cases:
- Parameter configuration
- Map loading/unloading
- Coordinate transformations
- Specific robot actions with results

### Actions - Goal-Oriented Communication
Actions provide goal-oriented communication with feedback:
- Clients send goals to action servers
- Servers provide feedback during execution
- Servers send results when complete
- Supports cancellation and preemption
- Ideal for long-running operations with progress tracking

Example use cases:
- Navigation to a goal location
- Trajectory execution
- Complex manipulation tasks
- Calibration procedures

## Publish/Subscribe vs Request/Response Patterns

### Publish/Subscribe (Topics)
**Characteristics:**
- Asynchronous communication
- One-to-many or many-to-many communication
- No guaranteed delivery
- Continuous data flow
- Low latency for streaming data

**When to use:**
- Sensor data broadcasting
- Status monitoring
- Control command streaming
- Real-time data visualization

### Request/Response (Services)
**Characteristics:**
- Synchronous communication
- One-to-one communication
- Guaranteed delivery and response
- Request-response pattern
- Higher latency but with confirmation

**When to use:**
- Configuration changes
- One-time operations
- Operations requiring results
- Error handling and validation

## Quality of Service (QoS) Profiles

QoS profiles allow fine-tuning of communication behavior to meet specific requirements:

### Reliability Policy
- **Reliable**: All messages are guaranteed to be delivered (with retries)
- **Best Effort**: Messages may be lost, but with minimum delay

### Durability Policy
- **Transient Local**: Late-joining subscribers receive the most recent message
- **Volatile**: Only future messages are sent to new subscribers

### Deadline
- Specifies the maximum time between consecutive messages
- Used for timing-sensitive applications

### Lifespan
- Defines how long messages remain valid after publication
- Important for time-sensitive data

### History Policy
- **Keep Last N**: Maintain only the N most recent messages
- **Keep All**: Maintain all messages (limited by memory)

### Real-time Constraints and QoS
For humanoid robots with real-time requirements:
- Use Reliable policy for critical control data
- Use Best Effort for high-frequency sensor data where some loss is acceptable
- Configure appropriate deadlines for timing-critical operations
- Balance between Keep Last and Keep All based on memory constraints and data importance

## Summary
The ROS 2 communication model provides flexible patterns for different robotics needs. Topics handle streaming data, services handle request-response operations, and actions handle long-running tasks with feedback. QoS profiles allow tuning communication behavior to meet real-time and reliability requirements.

## Next Steps
Continue to [Chapter 3: AI Agents to Robot Control](./chapter-3-ai-agents-robot-control.md) to learn how to bridge AI algorithm outputs to robot controllers.