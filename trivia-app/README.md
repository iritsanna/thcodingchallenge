# Trivia App

A full-stack trivia application built with React (frontend) and FastAPI (backend), using SQLite for data storage. The app fetches trivia questions from the Open Trivia Database API and allows users to save their favorite questions.

This project is a coding challenge submission for Telus, demonstrating full-stack development skills including containerization with Docker, API integration, and database management.

## Features

- Fetch random trivia questions from Open Trivia Database
- Filter questions by category, difficulty, and type
- Save favorite questions to a database
- View and manage saved favorites
- Responsive web interface

## Technologies Used

- **Frontend**: React.js
- **Backend**: FastAPI (Python)
- **Database**: SQLite
- **Containerization**: Docker & Docker Compose
- **External API**: Open Trivia Database (OpenTDB)

## Architecture

The application is containerized using Docker Compose with two services:

- **Backend**: FastAPI server handling API requests, fetching trivia from OpenTDB, and managing database operations
- **Frontend**: React application providing the user interface

The backend uses a local SQLite database file for storing favorite questions.

## API Endpoints

### Backend API (Port 5000)

- `GET /api/trivia` - Fetch trivia questions with optional query parameters:
  - `amount` (1-50, default 10)
  - `category` (9-32)
  - `difficulty` (easy/medium/hard)
  - `type` (multiple/boolean)

- `POST /favorites` - Save a question to favorites (expects JSON with question, answer, category, difficulty)

- `GET /favorites` - Retrieve all saved favorite questions

## About Open Trivia Database

The Open Trivia Database (OpenTDB) is a free, open-source API that provides a large collection of trivia questions across multiple categories, difficulties, and types. It offers over 4,000 verified questions and is maintained by the community. For more information, visit https://opentdb.com/.

## Prerequisites

- Docker and Docker Compose installed on your system

## Setup and Installation

1. Clone or download the project to your local machine.

2. Navigate to the project root directory (`trivia-app`).

3. Run the following command to build and start the services:

   ```bash
   docker-compose up --build
   ```

   This will:
   - Build and run the backend API on port 5000
   - Build and run the frontend React app on port 3000

## Usage

1. Open your web browser and navigate to `http://localhost:3000` to access the frontend.

2. Use the navigation buttons to switch between "Trivia Questions" and "Your Favorites".

3. In the Trivia section, fetch random trivia questions from the Open Trivia Database. You can filter questions by category, difficulty, and type.

4. For each question, view the question, select an answer, and save it to your favorites if desired.

5. Switch to the Favorites section to view and manage all your saved favorite questions.

## Troubleshooting

- **Port conflicts**: Ensure ports 3000 and 5000 are not in use by other applications.
- **Docker issues**: Make sure Docker Desktop is running and you have sufficient resources allocated.
- **Build failures**: If `docker-compose up --build` fails, try `docker system prune` to clean up unused images and retry.
- **Database persistence**: The SQLite database is stored locally in the backend container. Favorites persist between runs unless the container is removed.

### Frontend

1. Navigate to `frontend/` directory.
2. Install dependencies: `npm install`
3. Start the development server: `npm start`

### Database

The database is handled via Docker in the compose file. For local development, you can run PostgreSQL separately.

## Technologies Used

- **Frontend**: React
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **External API**: Open Trivia Database