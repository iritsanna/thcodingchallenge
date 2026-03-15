import React,{useState, useEffect, useCallback} from "react"
import {getTrivia,saveFavorite} from "./api"

function Trivia(){
  // State for storing all fetched questions
  const [questions,setQuestions] = useState([])
  // State for filtered questions based on search
  const [filteredQuestions, setFilteredQuestions] = useState([])
  // State for search term
  const [searchTerm, setSearchTerm] = useState("")
  // State for loading indicator
  const [loading, setLoading] = useState(true)
  // State for tracking which answers are revealed
  const [revealedAnswers, setRevealedAnswers] = useState(new Set())
  // State for categories from API
  const [categories, setCategories] = useState([])
  // State for selected category filter
  const [selectedCategory, setSelectedCategory] = useState("")
  // State for selected difficulty filter
  const [selectedDifficulty, setSelectedDifficulty] = useState("")

  // Function to load trivia questions with filters
  const loadTrivia = useCallback(() => {
    setLoading(true)
    getTrivia(50, selectedCategory || null, selectedDifficulty || null).then(res=>{
      setQuestions(res.data)
      setFilteredQuestions(res.data)
      setLoading(false)
    }).catch(err => {
      console.error("Error loading trivia:", err)
      setLoading(false)
    })
  }, [selectedCategory, selectedDifficulty])

  // Function to load categories from OpenTDB
  const loadCategories = () => {
    fetch("https://opentdb.com/api_category.php")
      .then(res => res.json())
      .then(data => {
        if (data.trivia_categories) {
          setCategories(data.trivia_categories)
        }
      })
      .catch(err => console.error("Error loading categories:", err))
  }

  // Load categories on component mount
  useEffect(() => {
    loadCategories()
  }, [])

  // Load trivia when filters change
  useEffect(() => {
    loadTrivia()
  }, [loadTrivia])

  // Filter questions based on search term
  useEffect(() => {
    const filtered = questions.filter(
      (q) =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.correct_answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.difficulty.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredQuestions(filtered);
  }, [searchTerm, questions])

  // Toggle answer visibility for a question
  const toggleAnswer = (index) => {
    const newRevealed = new Set(revealedAnswers);
    if (newRevealed.has(index)) {
      newRevealed.delete(index);
    } else {
      newRevealed.add(index);
    }
    setRevealedAnswers(newRevealed);
  }

  // Save a question to favorites
  const save = (q)=>{
    const favoriteData = {
      question: q.question,
      answer: q.correct_answer,
      category: q.category,
      difficulty: q.difficulty
    }
    saveFavorite(favoriteData)
    alert("Saved!")
  }

  // Show loading message if still loading
  if(loading) return <div style={{fontStyle: "italic"}}>Loading trivia questions...</div>

  return(

    <div style={{padding: "20px"}}>

      <h2 style={{color: "#333", borderBottom: "2px solid #4B0082", paddingBottom: "10px", marginBottom: "20px"}}>Live Trivia Questions</h2>

      <div style={{marginBottom: "20px", display: "flex", gap: "15px", flexWrap: "wrap"}}>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px"
          }}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontSize: "14px"
          }}
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div style={{marginBottom: "20px"}}>
        <input
          type="text"
          placeholder="Search questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            fontSize: "14px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{textAlign: "center", marginBottom: "30px"}}>
        <button
          onClick={loadTrivia}
          disabled={loading}
          style={{
            backgroundColor: loading ? "#ccc" : "#4B0082",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px"
          }}
        >
          {loading ? "Loading..." : "Refresh Questions"}
        </button>
      </div>

      <div style={{display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))"}}>

        {filteredQuestions.map((q,i)=>(
          <div key={i} style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "20px",
            backgroundColor: "white",
            marginBottom: "10px"
          }}>

            <div style={{marginBottom: "15px"}}>
              <strong style={{color: "#4B0082", fontSize: "18px"}}>Question:</strong>
              <div style={{marginTop: "8px", lineHeight: "1.4"}} dangerouslySetInnerHTML={{__html: q.question}} />
            </div>

            <div style={{display: "flex", gap: "15px", fontSize: "14px", color: "#666", marginBottom: "15px", fontStyle: "italic"}}>
              <span><strong>Category:</strong> {q.category}</span>
              <span><strong>Difficulty:</strong> {q.difficulty}</span>
            </div>

            {revealedAnswers.has(i) && (
              <div style={{marginBottom: "15px", padding: "10px", backgroundColor: "#e8f5e8", borderRadius: "5px"}}>
                <strong style={{color: "#28a745"}}>Answer:</strong> <span dangerouslySetInnerHTML={{__html: q.correct_answer}} />
              </div>
            )}

            <div style={{display: "flex", gap: "10px", marginTop: "10px"}}>
              <button
                onClick={(e) => { e.stopPropagation(); toggleAnswer(i); }}
                style={{
                  backgroundColor: "#4B0082",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                {revealedAnswers.has(i) ? "Hide Answer" : "Show Answer"}
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); save(q); }}
                style={{
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Save to Favorites
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>

  )

}

export default Trivia
