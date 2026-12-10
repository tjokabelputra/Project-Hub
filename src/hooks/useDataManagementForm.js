import { useState } from 'react';
import useInput from './useInput.js';

function useDataManagement() {
  const [isEdit, setIsEdit] = useState(false);
  const [id, setId] = useState('');
  const [pageIndex, setPageIndex] = useState(0);
  const [type, setType] = useState('');
  const [name, onNameChange, setName] = useInput('');
  const [unitName, onUnitNameChange, setUnitName] = useInput('');
  const [username, onUsernameChange, setUsername] = useInput('');
  const [email, onEmailChange, setEmail] = useInput('');
  const [role, setRole] = useState('');
  const [pmId, onPmIdChange, setPmId] = useInput('');
  const [bpId, onBpIdChange, setBpId] = useInput('');

  const emptyInput = () => {
    setIsEdit(false);
    setId('');
    setType('');
    setName('');
    setUnitName('');
    setUsername('');
    setEmail('');
    setRole('');
    setPmId('');
    setBpId('');
  };

  const onBackPressed = () => {
    setPageIndex(0);
    emptyInput();
  };

  const onAddData = (filterIndex) => {
    emptyInput();

    setPageIndex(
      filterIndex === 2
        ? 2
        : filterIndex === 3
          ? 3
          :1
    );
  };

  const onRoleSelected = (item, selectedRole) => {
    setId(item.id);
    setType(selectedRole);
    setName(item.nama);
    setIsEdit(true);
    setPageIndex(1);
  };

  const onUnitSelected = (item) => {
    setId(item.id);
    setUnitName(item.nama);
    setIsEdit(true);
    setPageIndex(2);
  };

  return {
    isEdit,
    setIsEdit,
    id,
    setId,
    pageIndex,
    setPageIndex,
    type,
    setType,
    name,
    onNameChange,
    setName,
    unitName,
    onUnitNameChange,
    setUnitName,
    username,
    onUsernameChange,
    setUsername,
    email,
    onEmailChange,
    setEmail,
    role,
    setRole,
    pmId,
    onPmIdChange,
    setPmId,
    bpId,
    onBpIdChange,
    setBpId,
    emptyInput,
    onBackPressed,
    onAddData,
    onRoleSelected,
    onUnitSelected,
  };
}

export default useDataManagement;