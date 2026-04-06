# 🚀 Kafka Node.js Implementation

A professional, high-performance implementation of **Apache Kafka** using **Node.js** and **KafkaJS**. This project demonstrates the core concepts of Producers and Consumers with support for both local (Docker) and remote (EC2) broker environments.

---

## 🏛️ Architecture Overview

The system follows a standard Pub-Sub architecture, where the **Producer** sends event-driven JSON payloads to a specific **Kafka Topic**, and the **Consumer** asynchronously processes these events.

```mermaid
graph LR
    P[Node.js Producer] -- "Send Event" --> T["Kafka Topic (test-topic)"]
    T -- "Subscribe & Poll" --> C[Node.js Consumer]
    subgraph "Infrastructure (Docker / EC2)"
    K[Kafka Broker]
    Z[Zookeeper]
    K --- Z
    end
    T -.-> K
```

---

## ✨ Features

- ✅ **Asynchronous Messaging**: Decoupled producer-consumer communication.
- ✅ **Dynamic Connectivity**: Support for local `localhost:9092` and remote EC2 broker configurations.
- ✅ **Infrastructure-as-Code**: Pre-configured `docker-compose` for instant local development.
- ✅ **Fault Tolerant**: Built-in retries and leader election handling.

---

## 🛠️ Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Kafka](https://img.shields.io/badge/Apache%20Kafka-231F20?style=flat&logo=apachekafka&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS%20EC2-232F3E?style=flat&logo=amazonwebservices&logoColor=white)

---

## ⚙️ Setup & Installation

### 1. Local Development (Docker)
Ensure Docker is running, then spin up the Kafka environment:
```bash
docker-compose up -d
```

### 2. Node.js Dependencies
Install the required packages to handle KafkaJS interactions:
```bash
npm install
```

---

## 🚀 Execution Guide

### 📤 Start Producer
Sends a JSON message `{"msg": "Hello Yash 🚀"}` to the topic.
```bash
node producer.js
```

### 📥 Start Consumer
Listens for incoming messages in a specified group.
```bash
node consumer.js
```

---

## 📂 Project Structure

| File | Responsibility |
| :--- | :--- |
| `producer.js` | Configures Kafka client and sends messages to topics. |
| `consumer.js` | Joins a Consumer Group and processes event streams. |
| `docker-compose.yml` | Defines the local Kafka & Zookeeper services. |
| `README.md` | Comprehensive project documentation. |

---

## 💡 Common Commands Reference

| Operation | Command |
| :--- | :--- |
| **Start Infrastructure** | `docker-compose up -d` |
| **Stop Infrastructure** | `docker-compose down` |
| **View Kafka Logs** | `docker-compose logs -f kafka` |
| **Check Port Status** | `lsof -i :9092` |

---

## ⚠️ Troubleshooting

- **Connection Refused (`ECONNREFUSED`)**: Ensure the broker IP in your `.js` files matches your current environment (Local vs. EC2).
- **Leadership Errors**: This is normal during initial topic creation. The client will automatically retry until the leader is elected.