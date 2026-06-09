import React from 'react';

function Welcome({ navigate }) {
  return (
    <div className="welcome-page">
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,</p>
      </div>
      <div>
        <button className="btn-primary" onClick={() => navigate('register')}>
          Create Account
        </button>
        <button className="btn-secondary" onClick={() => navigate('login')}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
