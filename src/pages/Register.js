import React, { useState } from 'react';

function Register({ navigate }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    navigate('account', {
      name: form.fullName || 'Marry Doe',
      email: form.email || 'Marry@Gmail.Com',
    });
  };

  return (
    <div className="auth-page">
      <h1>Create your<br />PopX account</h1>

      <div className="form-group">
        <label>Full Name*</label>
        <input
          type="text"
          name="fullName"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Phone number*</label>
        <input
          type="tel"
          name="phone"
          placeholder="Marry Doe"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Email address*</label>
        <input
          type="email"
          name="email"
          placeholder="Marry Doe"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Password *</label>
        <input
          type="password"
          name="password"
          placeholder="Marry Doe"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Company name</label>
        <input
          type="text"
          name="company"
          placeholder="Marry Doe"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      <div className="radio-group">
        <label className="radio-label">Are you an Agency?*</label>
        <div className="radio-options">
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="yes"
              checked={form.isAgency === 'yes'}
              onChange={handleChange}
            />
            Yes
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="isAgency"
              value="no"
              checked={form.isAgency === 'no'}
              onChange={handleChange}
            />
            No
          </label>
        </div>
      </div>

      <div className="auth-footer">
        <button className="btn-primary" onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;
