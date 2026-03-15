import React from "react";

function Footer() {
  return (
    <footer style={{
      backgroundColor: "#228B22",
      color: "white",
      padding: "15px",
      textAlign: "center",
      borderTop: "1px solid #dee2e6",
      marginTop: "auto"
    }}>
      <p style={{margin: "0", fontStyle: "italic"}}> Trivia App - Powered by Open Trivia Database</p>
    </footer>
  );
}

export default Footer;