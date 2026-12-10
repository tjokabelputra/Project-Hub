import React from 'react';
import PropTypes from 'prop-types';
import { FaIdCardAlt } from 'react-icons/fa';

function ProfileAccountInfoComponent({ user, onLogout }) {
  const profilePictureUrl =
        `https://ui-avatars.com/api/?name=${encodeURIComponent(user.nama || 'User')}&background=random&color=CBD5E1&bold=true`;

  return (
    <div className="profile-page__info">
      <div className="profile-page__header">
        <div className="profile-page__icon">
          <FaIdCardAlt />
        </div>
        <div className="profile-page__header-text">
          <p>Informasi Akun</p>
          <p>Rincian data kepegawaian</p>
        </div>
      </div>
      <div className="profile-page__main">
        <div className="profile-page__profile-picture">
          <img
            src={profilePictureUrl}
            alt="profile picture"/>
        </div>
        <div className="profile-page__profile_info">
          <p>{user.nama}</p>
          <p>{user.email}</p>
        </div>
      </div>
      <div className="profile-page__actions">
        <div className="profile-page__logout-info">
          <p>Sesi Akun</p>
          <p>Keluar dari akun.</p>
        </div>
        <button
          type="button"
          className="profile-page__logout-button"
          onClick={onLogout}>Keluar Akun</button>
      </div>
    </div>
  );
}

ProfileAccountInfoComponent.propTypes = {
  user: PropTypes.shape({
    nama: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default ProfileAccountInfoComponent;