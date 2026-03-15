import React from "react";

function Header() {
  return (
    <header style={{
      backgroundColor: "#4B0082",
      color: "white",
      padding: "20px",
      textAlign: "center",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{margin: "0"}}>Trivia App</h1>
      <p style={{margin: "5px 0 0 0", opacity: "0.9", fontStyle: "italic"}}>Test your knowledge and save your favorites!</p>
    </header>
  );
}

export default Header;