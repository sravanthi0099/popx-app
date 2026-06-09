import React, { useState } from 'react';

function Login({ navigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isActive = email.length > 0 && password.length > 0;

  const handleLogin = () => {
    if (!isActive) return;
    navigate('account', { name: 'Marry Doe', email: email || 'Marry@Gmail.Com' });
  };

  return (
    <div className="auth-page">
      <h1>Signin to your<br />PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="auth-footer">
        <button
          className={`btn-disabled ${isActive ? 'active' : ''}`}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
