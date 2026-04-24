"use client";

import { useState } from "react";

export default function Home() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>👁️ Show / Hide</h1>

      <button
        onClick={() => setShow(!show)}
        style={{ padding: "10px", marginBottom: "20px" }}
      >
        Toggle Text
      </button>

      {show && <h2>Hello 👋 This is text!</h2>}
    </div>
  );
}