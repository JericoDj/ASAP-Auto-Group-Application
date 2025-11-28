Customer Portal MVP — Technical Notes

This document outlines the architecture, design decisions, setup instructions, and implementation details for the Customer Portal MVP. The project consists of a Next.js frontend and an Express.js + MongoDB backend, and includes integration with a real ServiceM8 API endpoint.

🚀 1. How to Run the Project

The project is split into two applications:

Backend — Express.js + MongoDB

Frontend — Next.js (App Router)

Follow the steps below to run both services locally.

🟦 Backend Setup (Express.js + MongoDB)
1️⃣ Install dependencies
cd backend-ExpressJS
npm install

2️⃣ Create a .env file
PORT=4000
MONGO_URI=<your-mongodb-connection-string>
SERVICEM8_API_KEY=<your-servicem8-x-api-key>

3️⃣ Start MongoDB

If using MongoDB Atlas, ensure IP whitelist is open (0.0.0.0/0 for development)

If local, ensure the MongoDB service is running

4️⃣ Start the backend
npm run dev

5️⃣ Backend runs at:
http://localhost:4000


You should see:

MongoDB connected
API running at http://localhost:4000

🟧 Frontend Setup (Next.js)
1️⃣ Install dependencies
cd frontend
npm install

2️⃣ Create .env.local
NEXT_PUBLIC_API_URL=http://localhost:4000

3️⃣ Start frontend
npm run dev

4️⃣ Frontend is available at:
http://localhost:3000

🟩 Testing Flow

Visit → http://localhost:3000

Login using any email + phone number

Dashboard redirects

View bookings

Open booking details

Send/view messages

Create new bookings

Trigger ServiceM8 forms integration

🧱 2. What Was Built
Backend Features
✔ User Authentication

Login using email + phone

Auto-creates user if not found

Uses a lightweight session token (base64-encoded)

✔ Bookings Module

Get all bookings

Get a single booking

Create bookings

Add attachments (metadata only)

Retrieve attachments

✔ Messaging Module

Send a message tied to a booking

Retrieve all messages for that booking

✔ ServiceM8 Integration (Real API Call)

Uses the ServiceM8 v1.0 Forms API:

List forms

Create a form

Retrieve a form

Authorization uses:

X-Api-Key: <your-servicem8-api-key>

Frontend Features (Next.js)
✔ Login Page

Simple email + phone input

Stores token + user session in localStorage

✔ Protected Dashboard

Only accessible when logged in

Displays greeting and navigation links

✔ Bookings List

Fetches bookings from /bookings

Lists all bookings for the user

✔ Booking Details Page

Full booking information

Attachments section

Messaging panel (send + view messages)

✔ ServiceM8 Form Trigger

“Send us a message / inquiry form” button

Calls backend → ServiceM8 API

Creates a form instance in ServiceM8

🗄️ 3. Database Choice: MongoDB

MongoDB was used for:

Persistent Data Storage: bookings, users, messages, attachments

Schema Flexibility: easy to modify models during rapid MVP development

JSON-Native Structure: integrates naturally with Express.js REST APIs

Scalability: allows future horizontal scaling without refactoring

Fast Setup: enables fast iteration in a time-constrained assessment

Models include:

user.model.js
booking.model.js
message.model.js


Each model uses Mongoose for validation and CRUD operations.

🧠 4. Reasoning Behind the Approach

Express.js was chosen for clarity, speed, and simple REST route creation.

Next.js App Router offered:

client/server components

built-in routing

simple auth gating

MongoDB provided fast persistence with flexibility—ideal for a POC.

ServiceM8 Forms API was picked because it's straightforward, well-documented, and satisfies the requirement for at least one real API call.

Lightweight auth system kept development fast while meeting the requirements.

Clean folder structure (controllers, services, routes) makes future maintenance easier.

📌 5. Assumptions Made

No password-based security is required—email + phone is sufficient for this POC.

Bookings are associated with users via email.

Attachments do not require file uploads—metadata only.

UI design is not a priority; functionality is.

Only one ServiceM8 API integration is required and acceptable.

The customer portal does not require multi-role support at this stage.

🚀 6. Potential Future Improvements

Implement secure JWT authentication

Support file uploads (e.g., S3)

Add job sync directly from real ServiceM8 Jobs API

Improve UI/UX using Tailwind or Material UI

Add pagination & sorting to bookings

Real-time messaging with WebSockets

Add unit tests & integration tests

Add admin dashboard

Dockerize the environment

Graceful error handling & request validation

🤖 7. How AI Assisted the Workflow

Helped design the backend architecture (routes, controllers, models).

Assisted in debugging route loading and module issues.

Generated boilerplate code for faster development.

Provided guidance on the ServiceM8 API format, auth headers, and endpoint structure.

Helped organize the folder structure for clean separation of concerns.

Produced documentation, payload samples, and testing strategies.

Accelerated rapid development within the 5-hour time constraint.