# 📅 Scheduler App (gRPC + React + Envoy)

A full-stack scheduling application built with Go (gRPC), React (TypeScript), and Envoy (gRPC-Web proxy).

This project demonstrates a production-style architecture where a browser communicates with a gRPC backend via Envoy.

- --

# **🧠 Architecture**

React (Frontend - :5173)

↓

Envoy Proxy (gRPC-Web - :8081)

↓

Go gRPC Server (Backend - :8080)

↓

MySQL Database

# **✨ Features**

- Create appointments
- View all scheduled appointments
- Update appointment details
- Delete appointments
- Conflict detection (prevents overlapping bookings)
- Drag-and-drop calendar support (optional extension)
- Clean UI with TailwindCSS
- --

# 🛠️ Tech Stack

## Backend

- Go (gRPC)
- MySQL
- UUID

## Frontend

- React + TypeScript
- TailwindCSS
- protobuf-ts

## Infrastructure

- Envoy Proxy
- Docker
- --

# 🚀 Getting Started (Local Development)

## **1. Start MySQL**

Make sure MySQL is running and your `.env` is configured:

*DB_USER=your_user*

*DB_PASSWORD=your_password*

*DB_HOST=localhost*

*DB_PORT=3306*

*DB_NAME=scheduler_db*

*SERVER_PORT=8080*

## 2. Run Backend (Go gRPC)

*cd scheduler-backend*

*go run ./cmd/server*

***You should see:***

*gRPC server running on :8080*

## 3. Run Envoy (gRPC-Web Proxy)

**From project root:**

*docker run --rm -it \*

*-p 8081:8081 \*

*-v "$(pwd)/envoy.yaml:/etc/envoy/envoy.yaml" \*

*envoyproxy/envoy:v1.31-latest*

## 4. Run Frontend

*cd scheduler-frontend*

*npm install*

*npm run dev*

**Open:**

*http://localhost:5173*

# 🔌 API (gRPC)

## Service

**appointment.AppointmentService**

## Methods

**CreateAppointment**

**GetAppointments**

**UpdateAppointment**

**DeleteAppointment**

# 🧪 Testing Backend with grpcurl

## Install:

***go install github.com/fullstorydev/grpcurl/cmd/grpcurl@latest***

## List services

*grpcurl -plaintext localhost:8080 list*

**Get appointments**

*grpcurl -plaintext -d '{}' \*

*localhost:8080 appointment.AppointmentService/GetAppointments*

**Create appointment**

*grpcurl -plaintext -d '{*

*"title": "Demo",*

*"description": "Testing API",*

*"start_time": "2026-03-26T10:00:00",*

*"end_time": "2026-03-26T11:00:00"*

*}' \*

*localhost:8080 appointment.AppointmentService/CreateAppointment*

## ⚠️ Error Handling

Prevents overlapping bookings

**Returns proper gRPC error:**

*codes.AlreadyExists*

*Frontend handles this to show user-friendly messages.*

# 📦 Docker Setup (Optional)

*docker compose up --build*

**Runs:**

### *backend*

### *frontend*

### *envoy*

### *mysql*

# *Project Structure*

**management_system/**

**├── scheduler-backend/**

**├── scheduler-frontend/**

**├── proto/**

**├── envoy.yaml**

**├── docker-compose.yml**

**└── README.md**

# *Key Highlights*

***Real-world gRPC + gRPC-Web architecture***

***Clean separation of concerns***

***Proxy-based communication (Envoy)***

***Production-style system design***

***Strong backend + frontend integration***

# Open-Ended Considerations

### 1. Recurring Appointments

A good way to approach recurring appointments is to avoid storing every repeated occurrence as a completely separate appointment from the start.

Instead, I would introduce the idea of a **recurring series**.

### Proposed approach

I would split the data into two concepts:

- **Appointment series**
    - `series_id`
    - `title`
    - `description`
    - `start_time`
    - `end_time`
    - recurrence rule such as:
        - daily
        - weekly
        - monthly
    - optional end condition:
        - ends on a date
        - ends after N occurrences
- **Appointment exceptions / overrides**
    - used when a single occurrence in a series is edited, skipped, or cancelled

### Why this is better

If I store every recurring appointment as a separate row immediately, it becomes harder to:

- update the whole series
- cancel future occurrences
- manage edits to one occurrence without breaking the rest
- keep storage efficient

Using a series model gives flexibility and scales better.

### Practical implementation path

For this assessment, I would likely implement a subset:

- support only **weekly recurrence**
- allow:
    - no recurrence
    - repeats weekly until a given date
- generate occurrences when querying a date range rather than pre-creating everything forever

That gives a clean first version without overengineering.

## **2. Scalability**

If this service had to run across multiple instances, I would make several changes.

### Current limitations

Right now, the application assumes a fairly simple single-service flow:

- one backend instance
- direct DB access
- conflict checks done in application code

That works for a single instance, but in a multi-instance setup you can get race conditions.

For example:

- Instance A checks whether a time slot is free
- Instance B checks the same slot at the same time
- both decide it is free
- both insert conflicting appointments

### *What I would change:*

### a. Move consistency protection closer to the database

I would make conflict detection more transactional so that multiple instances cannot create overlapping appointments at the same time.

That could involve:

- transactions
- row or range locking where appropriate
- stronger DB constraints or conflict-safe insert logic

### b. Make the app stateless

Each backend instance should be stateless so any request can be served by any instance. That means:

- no in-memory appointment state
- shared database
- config from environment variables
- container-friendly deployment

### c. Add a load balancer / gateway

Instead of a single instance, traffic would go through:

- Envoy / API gateway
- load balancer
- multiple backend replicas

### d. Add observability

With multiple instances, debugging becomes harder, so I would add:

- structured logs
- request IDs
- metrics
- health checks

### Summary

To scale safely, the main shift is:

- stateless app instances
- shared durable storage
- transactional conflict handling
- load-balanced deployment

### 3. Data Persistence

For this use case, **MySQL** is a good choice.

### Why MySQL fits well

Appointments are structured, relational data:

- title
- description
- start time
- end time
- potential future relation to users or appointment series

This fits naturally into a relational database.

### Benefits

- reliable persistence
- transactional support
- easy querying by time ranges
- good support for indexing
- easy future extension for:
    - recurring series
    - users
    - reminders
    - audit logs

### Why not something else?

An in-memory store would be too fragile because appointments must survive restarts.

A document database could work, but it does not offer as natural a fit for time-based constraints and relational growth as MySQL does here.

### Schema considerations

For a stronger production version, I would:

- index `start_time` and `end_time`
- validate data before insert
- use proper timestamp/datetime types consistently
- consider storing times in UTC

So for this scheduling service, MySQL is appropriate because it is simple, reliable, and well-suited to structured appointment data.

## Summary

For future evolution of the system, I would approach it this way:

- **Recurring appointments:** model recurring series rather than duplicating rows manually
- **Scalability:** make the service stateless and move conflict safety into transactional DB logic
- **Data persistence:** MySQL is a strong fit because appointments are structured relational data

### **Author**

*Oshodi Omolola*

Fullstack Developer