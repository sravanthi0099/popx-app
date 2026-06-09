import React, { useState } from 'react';
import './index.css';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import AccountSettings from './pages/AccountSettings';

function App() {
  const [page, setPage] = useState('welcome');
  const [userData, setUserData] = useState(null);

  const navigate = (target, data) => {
    if (data) setUserData(data);
    setPage(target);
  };

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        {page === 'welcome' && <Welcome navigate={navigate} />}
        {page === 'login' && <Login navigate={navigate} />}
        {page === 'register' && <Register navigate={navigate} />}
        {page === 'account' && <AccountSettings userData={userData} navigate={navigate} />}
      </div>
    </div>
  );
}

export default App;
