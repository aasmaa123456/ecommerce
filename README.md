# E-commerce Application

This project contains a React frontend and a Node.js/Express backend.

## Prerequisites

- Node.js installed on your machine.
- MongoDB connection string (optional, but recommended for full backend functionality).

## Project Structure

- `frontend/`: React application (User Interface)
- `backend/`: Express application (API Server)

## How to Run

### 1. Backend Setup

The backend handles API requests, database connections, and image uploads.

1.  Open a terminal.
2.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    node index.js
    ```
    The server will run on `http://localhost:4000`.

    > **Note:** By default, the backend tries to connect to a MongoDB database. If you see connection errors, ensure your internet connection works or update the MongoDB URI in `backend/index.js` line 15 with your own.

### 2. Frontend Setup

The frontend is the user interface you interact with.

1.  Open a **new** terminal window (keep the backend running).
2.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the application:
    ```bash
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.

## Features

- **Shop**: Browse all products.
- **Categories**: Filter by Men, Women, Kids.
- **Product Details**: View individual product information.
- **Cart**: Add items to cart (requires backend integration for persistence).
- **Login/Signup**: User authentication (requires backend running).

## Troubleshooting

- **Product Page Crash**: If you encounter errors on the product page, ensure you are accessing a valid product ID.
- **Backend Connection**: If images or data don't load, check if the backend server is running on port 4000.
