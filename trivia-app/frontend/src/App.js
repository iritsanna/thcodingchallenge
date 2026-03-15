import React from "react";
import Trivia from "./Trivia";
import Favorites from "./Favorites";
import Header from "./Header";
import Footer from "./Footer";

function App() {
  // State to manage which page is currently displayed: "trivia" or "favorites"
  const [page, setPage] = React.useState("trivia");

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Header component for the top of the app */}
      <Header />

      {/* Navigation bar with buttons to switch between Trivia and Favorites pages */}
      <nav style={{
        backgroundColor: "#f8f9fa",
        padding: "15px",
        borderBottom: "1px solid #dee2e6",
        display: "flex",
        justifyContent: "center",
        gap: "10px"
      }}>
        <button
          onClick={() => setPage("trivia")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4B0082",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          📚 Trivia Questions
        </button>
        <button
          onClick={() => setPage("favorites")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4B0082",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          ⭐ Your Favorites
        </button>
      </nav>

      {/* Main content area that renders either Trivia or Favorites component based on page state */}
      <main style={{ flex: "1" }}>
        {page === "trivia" ? <Trivia /> : <Favorites />}
      </main>

      {/* Footer component for the bottom of the app */}
      <Footer />
    </div>
  );
}

export default App;
