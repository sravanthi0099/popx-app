import React from 'react';

function AccountSettings({ userData }) {
  const name = userData?.name || 'Marry Doe';
  const email = userData?.email || 'Marry@Gmail.Com';

  return (
    <div className="settings-page">
      <div className="settings-header">Account Settings</div>

      <div className="settings-card">
        <div className="settings-profile">
          <div className="avatar-wrapper">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Profile"
            />
            <div className="avatar-camera">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15.2A3.2 3.2 0 1 1 15.2 12 3.2 3.2 0 0 1 12 15.2zm0-5.4A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM20 6h-2.18l-1.82-2H8L6.18 6H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z" />
              </svg>
            </div>
          </div>
          <div className="profile-info">
            <h2>{name}</h2>
            <p>{email}</p>
          </div>
        </div>

        <div className="settings-divider" />

        <div className="settings-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </div>
      </div>
    </div>
  );
}

export default AccountSettings;
