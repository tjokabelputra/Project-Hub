import React from 'react';
import PropTypes from 'prop-types';
import { FiLock } from 'react-icons/fi';
import GeneralInputComponent from '../Input/GeneralInputComponent.jsx';

function ProfilePasswordFormComponent({
  oldPassword,
  onOldPasswordChange,
  newPassword,
  onNewPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  isNewPasswordValid,
  isPasswordMatch,
  isFormValid,
  isLoading,
  onChangePassword,
}) {
  return (
    <div className="profile-page__reset-password">
      <div className="profile-page__header">
        <div className="profile-page__icon">
          <FiLock />
        </div>
        <div className="profile-page__header-text">
          <p>Reset Kata Sandi</p>
          <p>Masukan kata sandi lama dan kata sandi baru.</p>
        </div>
      </div>
      <div className="profile-page__reset-input">
        <GeneralInputComponent
          type="password"
          id="old"
          label="Kata Sandi Saat Ini"
          placeholder="Masukan kata sandi lama"
          value={oldPassword}
          onChange={onOldPasswordChange}/>
        <div className="profile-page__password-input">
          <GeneralInputComponent
            type="password"
            id="new"
            label="Kata Sandi Baru"
            placeholder="Masukan kata sandi baru"
            value={newPassword}
            onChange={onNewPasswordChange}/>
          <p className={`profile-page__password-hint ${
            newPassword.length === 0
              ? ''
              : isNewPasswordValid
                ? 'valid'
                : 'invalid'
          }`}>
              Minimal 8 karakter
          </p>
        </div>
        <div className="profile-page__password-input">
          <GeneralInputComponent
            type="password"
            id="confirm"
            label="Konfirmasi Sandi Baru"
            placeholder="Ulangi kata sandi baru"
            value={confirmPassword}
            onChange={onConfirmPasswordChange}/>
          {confirmPassword.length > 0 && (
            <p className={`profile-page__password-hint ${
              isPasswordMatch ? 'valid' : 'invalid'
            }`}>
              {isPasswordMatch
                ? 'Kata sandi cocok'
                : 'Kata sandi tidak cocok'}
            </p>
          )}
        </div>
      </div>
      <div className="profile-page__button">
        <button
          type="button"
          className={`profile-page__submit-password ${
            !isFormValid ? 'profile-page__submit-password-disable' : ''
          }`}
          onClick={onChangePassword}
          disabled={!isFormValid}>
          {isLoading ? 'Memproses...' : 'Ubah Kata Sandi'}
        </button>
      </div>
    </div>
  );
}

ProfilePasswordFormComponent.propTypes = {
  oldPassword: PropTypes.string.isRequired,
  onOldPasswordChange: PropTypes.func.isRequired,
  newPassword: PropTypes.string.isRequired,
  onNewPasswordChange: PropTypes.func.isRequired,
  confirmPassword: PropTypes.string.isRequired,
  onConfirmPasswordChange: PropTypes.func.isRequired,
  isNewPasswordValid: PropTypes.bool.isRequired,
  isPasswordMatch: PropTypes.bool.isRequired,
  isFormValid: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  onChangePassword: PropTypes.func.isRequired,
};

export default ProfilePasswordFormComponent;