# Node.js DevOps Docker Assignment

## Overview

This project demonstrates how to containerize a Node.js application using Docker and orchestrate multiple services using Docker Compose.

The application connects to MongoDB for data storage and Redis for caching. All services run in separate containers and communicate through the Docker Compose network.

---

## Technologies Used

* Node.js
* Express.js
* Docker
* Docker Compose
* MongoDB
* Redis

---

## Project Structure

```
devops-node-docker
│
├── src
│   └── server.js
│
├── package.json
├── package-lock.json
├── Dockerfile
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

---

## Application Endpoints

| Endpoint  | Method | Description                                             |
| --------- | ------ | ------------------------------------------------------- |
| `/`       | GET    | Returns a message confirming the application is running |
| `/health` | GET    | Returns health status of MongoDB and Redis              |

---

## Environment Variables

Configuration is managed using a `.env` file.

Example `.env` file:

```
PORT=8090

MONGO_URI=mongodb://mongo:27017/devopsdb

REDIS_HOST=redis
REDIS_PORT=6379
```

---

## Running the Application

### 1️⃣ Clone the Repository

```
git clone <your-repository-url>
cd devops-node-docker
```

### 2️⃣ Start the Containers

```
docker compose up --build
```

Docker Compose will start:

* Node.js application
* MongoDB database
* Redis cache

---

## Access the Application

Open in browser:

```
http://localhost:8090
```

Health check endpoint:

```
http://localhost:8090/health
```

Example response:

```
{
 "status": "OK",
 "mongodb": "connected",
 "redis": "connected"
}
```

---

## Stopping the Application

Press `CTRL + C` or run:

```
docker compose down
```

---

## Data Persistence

MongoDB data is stored using Docker volumes so data remains even if containers restart.

---

## Author

Ayush
