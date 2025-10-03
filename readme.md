# Ethereal-System

**Version:** 1.0.0
**Author:** Ethereal-Network

**Description:**
https://git.empurion.net/Empurion/Ethereal-System/releases$0
Ethereal-System is a modular, event-driven **Node.js/Docker ecosystem** designed to run highly scalable and resilient applications. 
It provides a **Core** for centralized management and **Nodes** for distributed execution, all communicating via WebSockets. 
Key features include **runtime state management**, scheduled loops, and **dynamic module and event reloading** via container volume binding, ensuring rapid development, **scalability, flexibility, and easy deployment**.

---


> ## 🛑 ALERT: IMPORTANT DOCUMENTATION & CODE ORIGIN
>
> | Document Component | Origin | Note |
> | :--- | :--- | :--- |
> | **Project Documentation** | **AI-Generated** (Large Language Model) | This overview and descriptive text were crafted using an AI assistant for clarity and professional presentation. |
> | **Source Code** | **Human-Developed** | **The Ethereal-System core and node code are original, human-written, and have been developed and rigorously reviewed by the Ethereal-Network team.** |


##### ⚠️ IMPORTANT DISCLAIMER: Documentation & Code Origin



We are committed to transparency. AI was utilized solely as a tool to generate clear and accessible documentation, not for writing the functional codebase.

---

## Table of Contents

* [Overview](#overview)
* [How It Works](#how-it-works)
* [Ethereal-System Modules](#ethereal-system-modules)
* [Applications & Events](#applications--events)
* [Running Core & Nodes](#running-core--nodes)
* [Internal Event System](#internal-event-system)
* [Features](#features)
* [Requirements](#requirements)
* [Installation](#installation)
* [Configuration](#configuration)
* [Folder Structure](#folder-structure)
* [Logging](#logging)
* [Docker Deployment](#docker-deployment)
* [Contributing](#contributing)
* [License](#license)

---

## Overview

Ethereal-System is a robust, event-driven Node.js framework built for managing distributed modules, devices, and dynamic systems. Its core strength lies in its **containerized deployment** model, which uses volume binding to enable true **hot-reloading** of application logic. This setup ensures **scalability, flexibility, and a streamlined development cycle** by avoiding full system restarts for code updates.

---

## How It Works

Ethereal-System is structured around a centralized **Core** and multiple distributed **Nodes**, all managed through seven root directories:

* **Applications/** - Main application code, extending the `Application` class.
* **Assets/** - Shared static assets used across different modules.
* **Data/** - Persistent storage for application state, configuration, and runtime data.
* **Events/** - Event classes that define cross-module and cross-node communication.
* **Packages/** - Application-specific dependencies (`package.json`, `node_modules`) for independent setups.
* **RepoBuild/** - Local builds used for clean repository management (ignored in production containers).
* **System/** - Core framework classes: `Core.js`, `Node.js`, `Event.js`, `Application.js`.

### 1. Core Initialization

The Core bootstraps the system by loading configuration, environment variables, and setting up the WebSocket server. It dynamically loads all modules and events. **Events are hot-reloaded every 10 seconds** from the host volume, while modules are reloaded upon container restart.

### 2. Module Registration

Modules are created by extending the base `Application` class. They can define scheduled loops, maintain internal state, and communicate exclusively via the event system. All active modules automatically register with the Core.

### 3. Node Communication

Nodes connect to the Core via WebSockets and can independently run one or more modules. The Core serves as the central manager, tracking node state, coordinating module execution, and ensuring seamless event propagation throughout the ecosystem.

### 4. Event Handling

Events define all communication within the system:

* **Local Events** remain scoped to a single module or node.
* **Global Events** are broadcast from the originating node to the Core, and then propagated to all other connected nodes. The dynamic event reloading mechanism applies code updates automatically without restarting the Core.

---

## Applications & Events

The system's modularity is driven by the structure of applications and events:
```
Root/
├─ Applications/
│ ├─ [application_name]/
│ │ ├─ [application_name].js - main module file (extends Application)
│ │ └─ [application_name]/ (Class1.js, Class2.js) - optional internal classes
├─ Data/
│ └─ [application_name]/
│   └─ Application.js - basic state/data/config storage
└─ Events/
  └─ [application_name]/
    ├─ OnBuild[application_name].js - Core hook for controlled module build
    └─ OnStart[application_name].js - Core hook for controlled module startup
```
### Creating an Application

1. **Structure:** Create an application folder under `Applications/` with a main entry file (`[application_name].js`).

2. **Base Class:** Extend the base `Application` class and define `state` (runtime status), `data` (module-specific data), and `config` (loops, version, etc.).

3. **Lifecycle Hooks:** Implement the required `build()` (preparation) and `run()` (execution) methods, which are automatically called by the Core at startup.

4. **Persistent Data:** Store configuration and persistent state in `Data/[application_name]/Application.js`.

### Creating Events

1. **Structure:** Place event files under `Events/[ApplicationName]/`.

2. **Base Class:** Extend the base `Event` class, defining event-specific data fields and implementing one or more of the following hooks:

* `onCoreNew()`: Triggered on the Core when the event is initiated.
* `onNodeNew()`: Triggered on a Node when the event is initiated.
* `onCoreReceived()`: Triggered when the Core receives the event from a Node.
* `onNodeReceived()`: Triggered when a Node receives the event from the Core.

### Dynamic Event Triggering

Events can be triggered by the Core, modules, or nodes. The event logic is automatically reloaded from the host machine every 10 seconds, enabling immediate updates without a full Core restart.

---

## Running Core & Nodes

The Ethereal-System promotes a distributed architecture where the Core and Nodes can run independently as separate processes or containers.

### Local Execution

Use the following commands to run locally:

| Component | Command | Description |
| ----- | ----- | ----- |
| **Core** | `node start.js` | Starts the central management service. |
| **Node** | `node applications/<ModuleName>/start.js` | Starts a Node running specific modules. |

### Dynamic Reloading

The system's strength lies in its containerization, which ensures:

* Isolated Core and module environments.
* Simplified dependency management.
* Easy horizontal scaling.
* **Dynamic Module/Event Updates:** All updates are applied either by **automatic event reloading** or by a quick **container restart** for module code, driven by volume binding.

---

## Internal Event System

The event system is the backbone of all inter-component communication.

* **Local Events:** Handled internally within the scope of a single module or node.
* **Global Events:** Propagated via WebSocket to the Core, which then broadcasts the event to other relevant nodes for execution.

Key Event Methods:

| Method | Description |
| ----- | ----- |
| `build(object)` | Used to prepare and validate event data before execution. |
| `run(callback)` | Executes the primary business logic of the event. |
| `onNew()` | A generic hook triggered when a new event instance is created. |
| `onReceived(callback)` | A generic hook triggered when the event is received by a listening component. |

---

## Features

* **Scalable Core/Node Architecture:** Modular Core with multiple independently running Nodes and Modules.
* **Event-Driven Design:** Reusable, structured event classes defining all inter-component communication.
* **WebSocket Communication:** Secure, real-time communication between the Core and all connected Nodes.
* **State Management:** Dynamic runtime configuration and persistent state management for all modules.
* **Hot Reloading (Events):** Event logic is automatically reloaded from the volume every **10 seconds** without requiring a Core restart.
* **Hot Reloading (Modules):** Module code updates are applied by simply **restarting the container** due to volume binding.
* **Docker-Ready Deployment:** Built for containerization and simplified scaling via `docker-compose`.
* **Validation:** Built-in runtime validation of configuration, state, and module data.
* **Integrated Logging:** Robust logging system with multiple levels and error notification support.

---

## Requirements

* **Node.js:** Version 18+ (LTS recommended)
* **npm**
* **Docker:** (Recommended for production deployment and dynamic reloading)

---

## Installation

```bash
git clone <repository-url>
cd ethereal-system
npm install
```

## Configuration

The system is configured using environment variables in a **`.env`** file:

| Variable | Description | 
 | ----- | ----- | 
| `NAME` | System instance name. | 
| `LOG_LEVEL` | Logging verbosity (0-5). | 
| `DOMAIN` | Domain for external access. | 
| `SOCKET_PORT` | Port for the WebSocket server. | 
| `SOCKET_URL` | WebSocket URL for Node connections. | 
| `SOCKET_TOKEN` | Authentication token for Node connections. | 
| `SOCKET_SIGNATURE` | Signature for secure WebSocket handshake. | 
| `PATH_MODULES` | Root path for application modules. | 
| `PATH_CONFIG` | Root path for configuration files. | 
| `PATH_DATA` | Root path for persistent data. | 
| `PATH_LOG` | Root path for log files. | 

## Folder Structure

```
Root/
├─ Applications/ (Application code, extending Application.js)
│ ├─ [application_name]/
│ │ ├─ [application_name].js
│ │ └─ [application_name]/ (internal classes)
├─ Assets/ (Shared static assets)
├─ Data/ (Persistent state, data, and config)
├─ Events/ (Event classes for communication)
├─ Packages/ (Standalone application dependencies)
├─ RepoBuild/ (Local-only build files)
└─ System/ (Core.js, Node.js, Event.js, Application.js - Framework classes)
```

> **Note:** During the Docker build process, files from the `System/` directory are copied into the container root to ensure main framework classes are immediately available to the running environment.

## Logging

The system features a structured logging utility with colored output and levels for easy debugging and monitoring:

| Level | Meaning | 
 | ----- | ----- | 
| **0** | Debug/Trace | 
| **1** | Info | 
| **2** | Notice | 
| **3** | Warning | 
| **4** | Error | 
| **5** | Critical | 

Logs at levels 4 and 5 (Error/Critical) can be configured to trigger external notification systems.

## Docker Deployment

Ethereal-System is optimized for containerized deployment:

1. **Build:** Use the provided Dockerfiles to build optimized images for the Core and/or Nodes.

2. **Orchestration:** Use `docker-compose` to manage the multi-container setup (Core and multiple Nodes).

3. **Volume Binding:** Ensure source code directories are mounted as volumes into the containers. This is the mechanism that enables **dynamic event and module updates**.

**Workflow:** Edit code on host $\to$ Container detects update (or is restarted) $\to$ Logic reloads automatically.

## Contributing

This is a proprietary system. Contributions are strictly limited to authorized developers within the Ethereal-Network team.

## License

Ethereal-System is protected by a proprietary license for internal use within Ethereal-Network. Unauthorized copying, distribution, or external use is strictly prohibited.
