import React from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { asyncUnsetAuthUser } from '../states/authUser/action.js';
import useChangePassword from '../hooks/useChangePassword.js';
import ProfileAccountInfoComponent from '../components/ProfilePage/ProfileAccountInfoComponent.jsx';
import ProfilePasswordFormComponent from '../components/ProfilePage/ProfilePasswordFormComponent.jsx';

function ProfilePage({ user }) {
  const dispatch = useDispatch();

  const password = useChangePassword();

  const onLogout = () => {
    dispatch(asyncUnsetAuthUser());
  };

  return (
    <section className="profile-page">
      <ProfileAccountInfoComponent
        user={user}
        onLogout={onLogout} />
      <ProfilePasswordFormComponent
        oldPassword={password.oldPassword}
        onOldPasswordChange={password.onOldPasswordChange}
        newPassword={password.newPassword}
        onNewPasswordChange={password.onNewPasswordChange}
        confirmPassword={password.confirmPassword}
        onConfirmPasswordChange={password.onConfirmPasswordChange}
        isNewPasswordValid={password.isNewPasswordValid}
        isPasswordMatch={password.isPasswordMatch}
        isFormValid={password.isFormValid}
        isLoading={password.isLoading}
        onChangePassword={password.onChangePassword}/>
    </section>
  );
}

ProfilePage.propTypes = {
  user: PropTypes.object.isRequired
};

export default ProfilePage;