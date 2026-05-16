import React, { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{position:"fixed",bottom:"20px",right:"20px"}}>
      <button onClick={() => setOpen(!open)}>💬</button>

      {open && (
        <div style={{width:"250px",height:"300px",background:"white"}}>
          <p>Hello! Ask about plants 🌱</p>
        </div>
      )}
    </div>
  );
}