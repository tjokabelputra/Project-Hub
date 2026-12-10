import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { asyncPopulateData } from '../states/shared/action.js';
import DataListComponent from '../components/ManagePage/sub/DataListComponent.jsx';
import RoleInputComponent from '../components/ManagePage/sub/RoleInputComponent.jsx';
import UnitInputComponent from '../components/ManagePage/sub/UnitInputComponent.jsx';
import UserInputComponent from '../components/ManagePage/sub/UserInputComponent.jsx';
import useDataManagementForm from '../hooks/useDataManagementForm.js';
import useRoleAction from '../hooks/useRoleAction.js';
import useUnitAction from '../hooks/useUnitAction.js';
import useUserAction from '../hooks/useUserAction.js';

function DataManagementPage() {
  const pms = useSelector((states) => states.pms);
  const bps = useSelector((states) => states.bps);
  const units = useSelector((states) => states.units);
  const users = useSelector((states) => states.users);
  const dispatch = useDispatch();

  const form = useDataManagementForm();
  const roleActions = useRoleAction({
    dispatch,
    type: form.type,
    id: form.id,
    name: form.name,
    emptyInput: form.emptyInput,
    setPageIndex: form.setPageIndex,
  });
  const unitActions = useUnitAction({
    dispatch,
    id: form.id,
    unitName: form.unitName,
    emptyInput: form.emptyInput,
    setPageIndex: form.setPageIndex,
  });
  const userActions = useUserAction({
    dispatch,
    username: form.username,
    email: form.email,
    role: form.role,
    pmId: form.pmId,
    bpId: form.bpId,
    emptyInput: form.emptyInput,
    setPageIndex: form.setPageIndex,
  });

  useEffect(() => {
    dispatch(asyncPopulateData());
  }, [dispatch]);

  return (
    <section className="management-page">
      {form.pageIndex === 0 && (
        <DataListComponent
          pms={pms}
          bps={bps}
          units={units}
          users={users}
          onAddData={form.onAddData}
          onRoleSelected={form.onRoleSelected}
          onUnitSelected={form.onUnitSelected}/>
      )}
      {form.pageIndex === 1 && (
        <RoleInputComponent
          isEdit={form.isEdit}
          id={form.id}
          onBackPressed={form.onBackPressed}
          bps={bps}
          pms={pms}
          type={form.type}
          onTypeChange={form.setType}
          name={form.name}
          onNameChange={form.onNameChange}
          onAddRole={roleActions.onAddRole}
          onEditRole={roleActions.onEditRole}/>
      )}
      {form.pageIndex === 2 && (
        <UnitInputComponent
          isEdit={form.isEdit}
          id={form.id}
          onBackPressed={form.onBackPressed}
          units={units}
          name={form.unitName}
          onNameChange={form.onUnitNameChange}
          onAddUnit={unitActions.onAddUnit}
          onEditUnit={unitActions.onEditUnit}/>
      )}
      {form.pageIndex === 3 && (
        <UserInputComponent
          onBackPressed={form.onBackPressed}
          name={form.username}
          onNameChange={form.onUsernameChange}
          email={form.email}
          onEmailChange={form.onEmailChange}
          role={form.role}
          onRoleChange={form.setRole}
          pmId={form.pmId}
          onPmIdChange={form.onPmIdChange}
          bpId={form.bpId}
          onBpIdChange={form.onBpIdChange}
          onAddUser={userActions.onAddUser}/>
      )}
    </section>
  );
}

export default DataManagementPage;