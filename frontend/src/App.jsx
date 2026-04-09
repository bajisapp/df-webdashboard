import React from "react";

function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Bootstrap is working 🚀
      </h2>

      <div className="row g-3">
        <div className="col bg-primary text-white p-3">Primary</div>
        <div className="col bg-secondary text-white p-3">Secondary</div>
        <div className="col bg-success text-white p-3">Success</div>
        <div className="col bg-danger text-white p-3">Danger</div>
      </div>
    </div>
  );
}

export default App;