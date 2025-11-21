# Mini Full-Stack Search

A compact full-stack application that allows users to search through a local FAQ dataset. It features a Node.js/Express backend with keyword scoring logic and a React/Vite frontend with a premium dark-mode UI.

## Features

- **Search**: Real-time search with keyword scoring (Title matches > Body matches).
- **Results**: Displays top 3 most relevant matches.
- **Bonus**:
    - **AI Summary**: Generates a combined summary of the top results.
    - **Sources**: Displays the source IDs for transparency.
- **UI**: Modern, responsive interface with glassmorphism and smooth animations.

## Tech Stack

- **Frontend**: React, Vite, TailwindCSS (v4), Lucide React.
- **Backend**: Node.js, Express.js.
- **Data**: Local JSON file (`backend/data/faqs.json`).

### 1. Backend Setup
The backend runs on port `3001`.

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm run dev
    ```
    The API will be available at `http://localhost:3001/api`.
    
    > **Optional Configuration**: You can create a `.env` file in the `backend` directory to set a custom port:
    > ```env
    > PORT=5000
    > ```

### 2. Frontend Setup
The frontend runs on port `5173`.

1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and visit:
    [http://localhost:5173](http://localhost:5173)

    > **Optional Configuration**: You can create a `.env` file in the `frontend` directory to point to a different backend URL:
    > ```env
    > VITE_API_URL=http://localhost:5000/api
    > ```

## API Endpoints

### `POST /api/search`

Searches the FAQ dataset.

-   **Request Body**:
    ```json
    {
      "query": "trust badges"
    }
    ```

-   **Response (200 OK)**:
    ```json
    {
      "results": [
        {
          "id": "1",
          "title": "Trust badges near CTA",
          "body": "Adding trust badges near the primary CTA increased signups by 12%."
        }
      ],
      "summary": "Adding trust badges near the primary CTA increased signups by 12%.",
      "sources": ["1"]
    }
    ```

## Assumptions & Decisions

-   **Data Source**: Used a local `faqs.json` file as requested, loaded into memory on startup for speed.
-   **Scoring Logic**: Implemented a simple weighting system (Title > Body).
-   **Environment Variables**: The app uses default ports (3001/5173). `.env` files are supported but optional for the default setup.
-   **Security**: Secrets are kept in `.env` and excluded via `.gitignore`.
