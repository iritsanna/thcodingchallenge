from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
import requests
import sqlite3

# Create FastAPI app instance with title
app = FastAPI(title="Open Trivia App Backend")

# Add CORS middleware to allow cross-origin requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to specific origins like ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database file name
DATABASE = "trivia.db"

def init_db():
    # Connect to SQLite database (creates file if it doesn't exist)
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    # Create favorites table if it doesn't exist
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS favorites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            question TEXT,
            answer TEXT,
            category TEXT,
            difficulty TEXT
        )
    ''')
    # Clear all existing favorites on startup
    cursor.execute('DELETE FROM favorites')
    conn.commit()
    conn.close()

# Initialize the database when the app starts
init_db()

@app.get("/api/trivia")
def get_trivia(
    amount: int = Query(10, ge=1, le=50),
    category: int = Query(None, ge=9, le=32),
    difficulty: str = Query(None, regex="^(easy|medium|hard)$"),
    type: str = Query(None, regex="^(multiple|boolean)$")
):
    """
    Fetch trivia questions from Open Trivia API with optional filters.
    """
    try:
        # Build query parameters for the external API
        params = {"amount": amount}
        if category:
            params["category"] = category
        if difficulty:
            params["difficulty"] = difficulty
        if type:
            params["type"] = type

        # Make request to Open Trivia Database API
        response = requests.get("https://opentdb.com/api.php", params=params)
        response.raise_for_status()
        data = response.json()

        # Return the results if available, otherwise empty list
        if "results" in data:
            return data["results"]
        else:
            return []
    except requests.RequestException as e:
        print(f"Trivia API request failed: {e}")
        return []

@app.post("/favorites")
def add_favorite(question: dict):
    """
    Save a trivia question to favorites.
    Expects question as dict with keys: question, answer, category, difficulty
    """
    try:
        # Connect to database
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        # Insert the question into favorites table
        cursor.execute('''
            INSERT INTO favorites (question, answer, category, difficulty)
            VALUES (?, ?, ?, ?)
        ''', (
            question.get("question"),
            question.get("answer"),
            question.get("category"),
            question.get("difficulty")
        ))
        conn.commit()
        favorite_id = cursor.lastrowid
        conn.close()
        return {"message": "Saved to favorites", "id": favorite_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save favorite: {str(e)}")

@app.get("/favorites")
def get_favorites():
    """
    Retrieve all saved favorite trivia questions from the database.
    """
    try:
        # Connect to database
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        # Select all favorites
        cursor.execute('SELECT id, question, answer, category, difficulty FROM favorites')
        rows = cursor.fetchall()
        conn.close()
        # Convert rows to list of dictionaries
        favorites = []
        for row in rows:
            favorites.append({
                "id": row[0],
                "question": row[1],
                "answer": row[2],
                "category": row[3],
                "difficulty": row[4]
            })
        return favorites
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get favorites: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    # Run the FastAPI app with uvicorn server
    uvicorn.run(app, host="0.0.0.0", port=5000)