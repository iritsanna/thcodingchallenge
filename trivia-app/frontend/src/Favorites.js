import React,{useEffect,useState} from "react"
import {getFavorites} from "./api"

function Favorites(){
  // State for storing favorite questions
  const [data,setData] = useState([])
  // State for loading indicator
  const [loading, setLoading] = useState(true)

  // Function to load favorites from backend
  const loadFavorites = () => {
    setLoading(true)
    getFavorites().then(res=>{
      setData(res.data)
      setLoading(false)
    }).catch(err => {
      console.error("Error loading favorites:", err)
      setLoading(false)
    })
  }

  // Load favorites on component mount
  useEffect(()=>{
    loadFavorites()
  },[])

  // Show loading message if still loading
  if(loading) return <div style={{textAlign: "center", padding: "20px", fontStyle: "italic"}}>Loading favorites...</div>

  return(

    <div style={{padding: "20px"}}>

      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px"}}>
        <h2 style={{color: "#333", borderBottom: "2px solid #4B0082", paddingBottom: "10px", margin: "0"}}>Your Favorite Questions</h2>
        <button
          onClick={loadFavorites}
          style={{
            backgroundColor: "#4B0082",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          🔄 Refresh
        </button>
      </div>

      {data.length === 0 ? (
        <div style={{textAlign: "center", color: "#666", fontSize: "18px", marginTop: "50px", fontStyle: "italic"}}>
          No favorites saved yet. Go to Trivia and save some questions!
        </div>
      ) : (
        <div style={{display: "grid", gap: "15px", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))"}}>
          {data.map((q)=>(
            <div key={q.id} style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              backgroundColor: "#f9f9f9",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}>
              <div style={{marginBottom: "10px"}}>
                <strong style={{color: "#4B0082"}}>Question:</strong> {q.question}
              </div>
              <div style={{marginBottom: "10px"}}>
                <strong style={{color: "#28a745"}}>Answer:</strong> {q.answer}
              </div>
              <div style={{display: "flex", gap: "15px", fontSize: "14px", color: "#666", fontStyle: "italic"}}>
                <span><strong>Category:</strong> {q.category}</span>
                <span><strong>Difficulty:</strong> {q.difficulty}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{marginTop: "30px", textAlign: "center", color: "#666", fontStyle: "italic"}}>
        Total favorites: {data.length}
      </div>

    </div>

  )

}

export default Favorites
