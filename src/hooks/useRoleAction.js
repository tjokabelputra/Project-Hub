import { asyncAddPm, asyncEditPm } from '../states/pms/action.js';
import { asyncAddBp, asyncEditBp } from '../states/bps/action.js';

function useRoleAction({ dispatch, type, id, name, emptyInput, setPageIndex }) {
  const onAddRole = async () => {
    try {
      if (type === 'Project Manager') {
        await dispatch(asyncAddPm(name));
      } else if (type === 'Business Partner') {
        await dispatch(asyncAddBp(name));
      } else {
        alert('Tipe pengguna tidak valid!');
        return false;
      }

      emptyInput();
      setPageIndex(0);

      return true;
    }
    catch (error) {
      alert(error.message || `Gagal menambahkan ${type}. Silakan coba lagi.`);

      return false;
    }
  };

  const onEditRole = async () => {
    try {
      if (type === 'Project Manager') {
        await dispatch(asyncEditPm({ id, name }));
      } else if (type === 'Business Partner') {
        await dispatch(asyncEditBp({ id, name }));
      } else {
        alert('Tipe pengguna tidak valid!');
        return false;
      }

      emptyInput();
      setPageIndex(0);

      return true;
    }
    catch (error) {
      alert(error.message || 'Gagal mengedit Role. Silakan coba lagi.');

      return false;
    }
  };

  return {
    onAddRole,
    onEditRole,
  };
}

export default useRoleAction;