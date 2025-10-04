# Ethereal-System

**Version:** 1.0.0  
**Author:** Ethereal-Network  

**Description:**  

Ethereal-System is a **modular, event-driven Node.js ecosystem** designed to manage **distributed applications and containers** at scale. It provides a **centralized Core** for orchestration and multiple **Nodes** for independent execution, all communicating through **WebSockets**. The system enables **dynamic module loading, runtime validation, hot-reloading, and robust event-driven communication**, making it highly scalable, resilient, and developer-friendly.

> ⚠️ **Warning**
>
> * This framework is modular and requires specific applications and events to function fully.  
> * Ethereal-System is **original, human-written code**, tested and optimized across multiple iterations.  
> * AI was used only for documentation clarity, **not for functional code**.  

---

## Table of Contents

* [Overview](#overview)  
* [Architecture & Workflow](#architecture--workflow)  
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

---

## Overview

Ethereal-System is built around a **Core + Node architecture**, enabling distributed execution of **multiple applications per container**. Key principles:

* **Event-driven architecture:** All inter-module and inter-node communication occurs via structured events.  
* **Dynamic runtime validation:** Modules validate state, data, and configuration at runtime.  
* **Hot-reloading:** Event code reloads automatically every 10 seconds; module code reloads with container restart.  
* **Flexible containerization:** Any container can host **multiple application modules**, easily moved or reassigned via folder mounts.  

---

## Architecture & Workflow

### 1. Core

* Acts as the **central orchestrator**.  
* Manages application lifecycle: `build()`, `run()`, loops, and event propagation.  
* Maintains **global state**, tracking active nodes, networks, containers, and application registry.  
* Periodically executes system-wide loops and emits Core-level events.  

### 2. Nodes

* Independent processes or containers running **one or multiple applications simultaneously**.  
* Connect to the Core via WebSockets and respond to events.  
* Modules can be dynamically added or removed by changing folder mount points without changing the container itself.  

### 3. Event System

* All communication occurs via **Event classes**.  
* Events can be scoped:
  * **Local Events:** Scoped to a single module or node.  
  * **Global Events:** Broadcast through the Core to all connected nodes.  
* Event lifecycle hooks:
  * `onCoreNew()`, `onNodeNew()` → triggered on creation.  
  * `onCoreReceived()`, `onNodeReceived()` → triggered on receipt.  
* Hot-reloading ensures events update automatically every 10 seconds via volume mounts.  

---

## Applications & Events

Applications extend the `Application` base class and define:

* `state` → Runtime status (enabled, ready, running, loops).  
* `data` → Module-specific data (nodes, users, ranks, etc.).  
* `config` → Configurable parameters including loop intervals and versioning.  

**Folder structure for applications and events:**
```
Applications/
├─ [ApplicationName]/
│ ├─ [ApplicationName].js # Main module file (extends Application)
│ └─ Classes/ # Optional internal classes
Data/
├─ [ApplicationName]/ # Persistent module state/config
Events/
├─ [ApplicationName]/
│ ├─ OnBuild[ApplicationName].js
│ └─ OnStart[ApplicationName].js
```
**Multiple Applications per Container**

* Any container can mount multiple application directories:  
```
volumes:
- ./Applications/Core:/app/Applications/Core
- ./Applications/House:/app/Applications/House
- ./Applications/Debugger:/app/Applications/Debugger
```
* Moving an application between containers is as simple as **changing the volume assignment**, enabling **dynamic redistribution of workloads**.  

**Event Execution Flow:**
Node or Core triggers event → Event is built and validated → run() executes → Core/Nodes receive results → Event completes

### Creating an Application

1. **Structure:** Create an application folder under `Applications/` with a main entry file (`[application_name].js`).  
2. **Base Class:** Extend the base `Application` class and define `state`, `data`, and `config`.  
3. **Lifecycle Hooks:** Implement `build()` and `run()` methods; Core calls them automatically.  
4. **Persistent Data:** Store configuration and persistent state in `Data/[application_name]/Application.js`.  

### Creating Events

1. **Structure:** Place event files under `Events/[ApplicationName]/`.  
2. **Base Class:** Extend the base `Event` class, define event-specific data fields, and implement hooks:  
* `onCoreNew()`, `onNodeNew()`, `onCoreReceived()`, `onNodeReceived()`  
3. **Dynamic Event Triggering:** Events can be triggered by Core, modules, or nodes and automatically reload every 10 seconds.  

---

## Running Core & Nodes

The Ethereal-System promotes a distributed architecture where the Core and Nodes can run independently as separate processes or containers.

### Local Execution

| Component | Command | Description |
| ----- | ----- | ----- |
| **Core** | node start.js | Starts the central management service. |
| **Node** | node applications/<ModuleName>/start.js | Starts a Node running specific modules. |

### Dynamic Reloading

* Isolated Core and module environments.  
* Simplified dependency management.  
* Easy horizontal scaling.  
* **Dynamic Module/Event Updates:** Automatic event reloading or container restart for module code via volume binding.  

---

## Internal Event System

* **Local Events:** Scoped to a single module or node.  
* **Global Events:** Propagated via WebSocket through Core to relevant nodes.  

Key Event Methods:

| Method | Description |
| ----- | ----- |
| build(object) | Prepare and validate event data. |
| run(callback) | Execute primary logic. |
| onNew() | Triggered when a new event instance is created. |
| onReceived(callback) | Triggered when event is received by a component. |

---

## Features

* **Scalable Core/Node Architecture**: Multiple Nodes and Modules.  
* **Event-Driven Design**: Structured inter-component communication.  
* **WebSocket Communication**: Real-time, secure messaging.  
* **State Management**: Runtime config and persistent data.  
* **Hot Reloading (Events)**: Automatic every 10 seconds.  
* **Hot Reloading (Modules)**: Apply updates via container restart.  
* **Docker-Ready Deployment**: Simplified multi-container orchestration.  
* **Validation**: Runtime validation of config, state, and data.  
* **Integrated Logging**: Multi-level logging and error notifications.  

---

## Requirements

* Node.js 18+  
* npm  
* Docker (recommended for production and hot-reloading)  

---

## Installation
```
git clone <repository-url>  
cd ethereal-system  
npm install  
```
## Configuration

Environment variables in `.env`:

| Variable | Description | 
| ----- | ----- | 
| NAME | System instance name. | 
| LOG_LEVEL | Logging verbosity (0-5). | 
| DOMAIN | Domain for external access. | 
| SOCKET_PORT | WebSocket server port. | 
| SOCKET_URL | WebSocket URL for Node connections. | 
| SOCKET_TOKEN | Authentication token. | 
| SOCKET_SIGNATURE | Secure handshake signature. | 
| PATH_MODULES | Root path for modules. | 
| PATH_CONFIG | Root path for configs. | 
| PATH_DATA | Root path for persistent data. | 
| PATH_LOG | Root path for logs. | 

## Folder Structure
```
Root/
├─ Applications/ (Application code, extending Application.js)  
├─ Assets/ (Shared static assets)  
├─ Data/ (Persistent state, data, config)  
├─ Events/ (Event classes for communication)  
├─ Packages/ (Standalone app dependencies)  
├─ RepoBuild/ (Local-only build files)  
└─ System/ (Core.js, Node.js, Event.js, Application.js - framework classes)  
```
> **Note:** System/ files are copied into container root during Docker build for immediate availability.  

## Logging

| Level | Meaning |
| ----- | ----- |
| 0 | Debug/Trace |
| 1 | Info |
| 2 | Notice |
| 3 | Warning |
| 4 | Error |
| 5 | Critical |

Levels 4 and 5 can trigger external notifications.  

## Docker Deployment

**1. Build Docker Images**  
```
docker build -t ethereal-system-[application]:[version] Packages/[ApplicationName]/  
```
Example:  
```
docker build -t ethereal-system-core:3.0.0 Packages/Core/  
docker build -t ethereal-system-house:2.0.0 Packages/House/  
```
**2. Orchestration with docker-compose**  
Containers can run **multiple applications simultaneously** via volume mounts:  
```
volumes:  
- ./Applications/Core:/app/Applications/Core  
- ./Applications/House:/app/Applications/House  
- ./Applications/Debugger:/app/Applications/Debugger  
```
**3. Volume Binding & Hot Reloading**  
* Events reload automatically every 10 seconds.  
* Module code reloads on container restart.  
* Applications can be moved or reassigned by changing volume mounts without rebuilding containers.  

**4. Workflow**  
Edit code on host → Container detects update or is restarted → Event/module logic reloads automatically → Core validates state and configuration.  

**5. Multi-Module Container Example**  
```
services:  
  '008':  
    container_name: MultiAppNode  
    image: ethereal-system-node:2.0.0  
    restart: unless-stopped  
    volumes:  
      - ./Applications/Core:/app/Applications/Core  
      - ./Applications/House:/app/Applications/House  
      - ./Applications/Debugger:/app/Applications/Debugger  
      - ./Events/Core:/app/Events/Core  
      - ./Events/House:/app/Events/House  
      - ./Events/Debugger:/app/Events/Debugger  
```
---

## Contributing

Proprietary system. Contributions limited to authorized Ethereal-Network developers.  

## License

Proprietary. Unauthorized copying, distribution, or external use is strictly prohibited.
