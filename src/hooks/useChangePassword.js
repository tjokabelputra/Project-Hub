import useInput from './useInput.js';
import { useState } from 'react';

function useChangePassword() {
  const [oldPassword, onOldPasswordChange, setOldPassword] = useInput('');
  const [newPassword, onNewPasswordChange, setNewPassword] = useInput('');
  const [confirmPassword, onConfirmPasswordChange, setConfirmPassword] = useInput('');
  const [isLoading, setIsLoading] = useState(false);

  const isNewPasswordValid = newPassword.length >= 8;

  const isPasswordMatch =
        confirmPassword.length >= 8 &&
        newPassword === confirmPassword;

  const isFormValid =
        oldPassword.length >= 8 &&
        isNewPasswordValid &&
        isPasswordMatch;

  const resetPasswordForm = () => {
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const onChangePassword = async () => {
    if (!isFormValid || isLoading) return false;

    setIsLoading(true);

    try {
      const success = await userApi.changePassword({
        currentPassword: oldPassword,
        newPassword,
      });

      if (success) {
        alert('Kata sandi berhasil diubah');
        resetPasswordForm();
      }

      return Boolean(success);
    }
    catch (error) {
      alert(error.message);
      return false;
    }
    finally {
      setIsLoading(false);
    }
  };

  return {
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
    resetPasswordForm,
  };
}

export default useChangePassword;