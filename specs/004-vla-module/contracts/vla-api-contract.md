# VLA API Contract: Vision-Language-Action Module

## Overview
This document defines the API contracts for the Vision-Language-Action (VLA) system, specifying the interfaces for voice-to-action pipelines, cognitive planning, and humanoid robot control.

## 1. Voice Command Processing API

### 1.1 Speech-to-Text Service
**Endpoint**: `POST /api/v1/speech/to-text`
**Purpose**: Convert audio input to text using Whisper API

**Request**:
```json
{
  "audio_data": "base64_encoded_audio",
  "language": "en",
  "model": "whisper-1"
}
```

**Response**:
```json
{
  "success": true,
  "text": "The recognized text from speech",
  "confidence": 0.95,
  "duration": 2.5
}
```

**Error Response**:
```json
{
  "success": false,
  "error": "audio_processing_failed",
  "message": "Could not process the audio input"
}
```

### 1.2 Command Interpretation Service
**Endpoint**: `POST /api/v1/commands/interpret`
**Purpose**: Interpret natural language command and convert to structured action

**Request**:
```json
{
  "command": "Go to the kitchen and bring me a red apple",
  "context": {
    "robot_state": "idle",
    "environment": "home",
    "objects": ["red apple", "kitchen"]
  }
}
```

**Response**:
```json
{
  "success": true,
  "intent": "fetch_object",
  "parameters": {
    "destination": "kitchen",
    "object": "red apple",
    "action": "grasp_and_deliver"
  },
  "confidence": 0.89
}
```

## 2. Cognitive Planning API

### 2.1 Task Decomposition Service
**Endpoint**: `POST /api/v1/planning/decompose`
**Purpose**: Decompose high-level commands into executable action sequences

**Request**:
```json
{
  "high_level_task": "Go to the kitchen and bring me a red apple",
  "robot_capabilities": ["navigation", "manipulation", "object_recognition"],
  "environment_context": {
    "location_map": "home_layout.json",
    "object_locations": ["apple_in_fridge"],
    "obstacles": []
  }
}
```

**Response**:
```json
{
  "success": true,
  "task_sequence": [
    {
      "id": 1,
      "action": "navigate",
      "parameters": {"destination": "kitchen"},
      "preconditions": [],
      "effects": ["robot_in_kitchen"]
    },
    {
      "id": 2,
      "action": "detect_object",
      "parameters": {"object_type": "red apple"},
      "preconditions": ["robot_in_kitchen"],
      "effects": ["object_location_known"]
    },
    {
      "id": 3,
      "action": "grasp_object",
      "parameters": {"object_id": "red_apple_123"},
      "preconditions": ["object_location_known"],
      "effects": ["object_grasped"]
    },
    {
      "id": 4,
      "action": "navigate",
      "parameters": {"destination": "user_location"},
      "preconditions": ["object_grasped"],
      "effects": ["robot_at_user"]
    },
    {
      "id": 5,
      "action": "release_object",
      "parameters": {},
      "preconditions": ["robot_at_user", "object_grasped"],
      "effects": ["task_completed"]
    }
  ]
}
```

### 2.2 Plan Validation Service
**Endpoint**: `POST /api/v1/planning/validate`
**Purpose**: Validate action plans for safety and feasibility

**Request**:
```json
{
  "action_plan": {
    "tasks": [
      // ... task sequence from decomposition
    ],
    "robot_state": {
      "position": [0, 0, 0],
      "battery_level": 0.85,
      "gripper_status": "open"
    }
  }
}
```

**Response**:
```json
{
  "valid": true,
  "safety_check_passed": true,
  "feasibility_score": 0.92,
  "issues": [],
  "recommended_adjustments": []
}
```

## 3. ROS 2 Action Mapping API

### 3.1 Navigation Action Service
**Endpoint**: `POST /api/v1/actions/navigate`
**Purpose**: Execute navigation actions through ROS 2

**Request**:
```json
{
  "goal_pose": {
    "position": {"x": 1.5, "y": 2.0, "z": 0.0},
    "orientation": {"x": 0.0, "y": 0.0, "z": 0.0, "w": 1.0}
  },
  "frame_id": "map",
  "timeout": 30.0
}
```

**Response**:
```json
{
  "success": true,
  "action_id": "nav_12345",
  "status": "executing",
  "estimated_duration": 15.5
}
```

### 3.2 Manipulation Action Service
**Endpoint**: `POST /api/v1/actions/manipulate`
**Purpose**: Execute manipulation actions through ROS 2

**Request**:
```json
{
  "action_type": "grasp",
  "object_id": "red_apple_123",
  "object_pose": {
    "position": {"x": 0.5, "y": 0.2, "z": 0.8},
    "orientation": {"x": 0.0, "y": 0.0, "z": 0.0, "w": 1.0}
  },
  "gripper_config": {
    "width": 0.08,
    "force": 50.0
  }
}
```

**Response**:
```json
{
  "success": true,
  "action_id": "manip_67890",
  "status": "completed",
  "grasp_success": true
}
```

## 4. Cognitive Loop Management API

### 4.1 Loop Execution Service
**Endpoint**: `POST /api/v1/loops/execute`
**Purpose**: Execute a complete cognitive loop (perceive, reason, act, feedback)

**Request**:
```json
{
  "loop_id": "cognitive_loop_001",
  "initial_state": {
    "perception": "active",
    "reasoning": "idle",
    "action": "pending"
  },
  "command": "Bring me the red book from the table",
  "loop_config": {
    "max_iterations": 10,
    "timeout": 120.0,
    "safety_enabled": true
  }
}
```

**Response**:
```json
{
  "success": true,
  "loop_id": "cognitive_loop_001",
  "status": "executing",
  "current_iteration": 1,
  "progress": 0.3,
  "estimated_completion": 45.0
}
```

### 4.2 Loop Status Service
**Endpoint**: `GET /api/v1/loops/{loop_id}/status`
**Purpose**: Get status of a cognitive loop execution

**Response**:
```json
{
  "loop_id": "cognitive_loop_001",
  "status": "completed",
  "current_phase": "feedback",
  "execution_time": 34.2,
  "success": true,
  "result": {
    "object_delivered": true,
    "user_confirmed": true
  }
}
```

## 5. Error Handling and Status Codes

### 5.1 Standard Error Response
All API endpoints follow this error response pattern:
```json
{
  "success": false,
  "error_code": "error_identifier",
  "message": "Human-readable error message",
  "details": {
    "timestamp": "2025-12-30T15:30:00Z",
    "request_id": "req_12345"
  }
}
```

### 5.2 Common Error Codes
- `invalid_input`: Request data is malformed or missing required fields
- `processing_failed`: System failed to process the request
- `resource_unavailable`: Required resources (robot, sensors) are not available
- `safety_violation`: Request would violate safety constraints
- `timeout`: Operation exceeded maximum allowed time
- `not_implemented`: Feature is not yet implemented

## 6. Security and Authentication

### 6.1 Authentication
All API endpoints require authentication using Bearer tokens:
```
Authorization: Bearer <token>
```

### 6.2 Rate Limiting
- Voice processing: 10 requests per minute per user
- Planning services: 5 requests per minute per user
- Action execution: 20 requests per minute per robot

## 7. Performance Requirements

### 7.1 Response Time SLAs
- Speech-to-text: < 2 seconds for audio under 10 seconds
- Command interpretation: < 500ms
- Task decomposition: < 2 seconds
- Action execution status: < 100ms
- Cognitive loop status: < 50ms

### 7.2 Availability
- API availability: 99.5% uptime
- Robot action availability: 95% when powered on
- Voice processing availability: 98% during operational hours