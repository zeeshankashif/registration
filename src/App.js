import React, { useState } from 'react';
import './App.css'; // This links your CSS file

function App() {
  const [user, setUser] = useState({ name: '', age: '' });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div className="page-wrapper">
      <div className="main-container">
        
        {/* Input Card */}
        <div className="input-card">
          <h2 className="title">Registration</h2>
          <div className="input-group">
            <label>Username</label>
            <input 
              name="name"
              type="text"
              placeholder="Enter name"
              onChange={handleInput} 
            />
          </div>
          <div className="input-group">
            <label>Age</label>
            <input 
              name="age"
              type="number"
              placeholder="Enter age"
              onChange={handleInput} 
            />
          </div>
          <div className="accent-bar"></div>
        </div>

        {/* Display Card */}
        <div className="display-card">
          <div className="status-dot"></div>
          <div className="display-content">
            <span className="badge">Live Preview</span>
            <h3>{user.name || "Username"}</h3>
            <p>{user.age ? `${user.age} Years Old` : "Age"}</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;