# AI Object Detection App

This project is an AI-powered object detection application. It features a FastAPI backend using YOLOv8 for real-time object detection and a React frontend (built with Vite) to display the video feed and detection results.

## Project Structure

*   **`backend/`**: Contains the FastAPI server, YOLO model configuration, and video frame processing logic.
*   **`frontend/`**: Contains the React application that connects to the backend via WebSockets for real-time video streaming and detection overlays.

## Features

*   **Real-time Object Detection**: Uses the YOLOv8 model for fast and accurate object detection.
*   **WebSocket Streaming**: Streams webcam frames and detection results from the backend to the frontend using WebSockets.
*   **React Frontend**: Provides a user-friendly interface to view the live video feed with bounding boxes and labels for detected objects.

## Tech Stack

*   **Backend**: Python, FastAPI, Uvicorn, Ultralytics YOLO, OpenCV, WebSockets.
*   **Frontend**: React, Vite, Recharts, React Webcam.

## Setup Instructions

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  (Optional but recommended) Create and activate a virtual environment.
3.  Install the required Python packages:
    ```bash
    pip install -r requirements.txt
    ```
4.  Start the FastAPI server:
    ```bash
    uvicorn main:app --reload
    ```
    The backend API will be available at `http://localhost:8000`.

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the Node.js dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The React application will be available at the URL provided by Vite (usually `http://localhost:5173`).

## Usage

1.  Ensure both the backend server and frontend development server are running.
2.  Open the frontend application in your web browser.
3.  The application will request access to your webcam.
4.  Once granted, the video feed will start streaming, and detected objects will be highlighted with bounding boxes and labels in real-time.
