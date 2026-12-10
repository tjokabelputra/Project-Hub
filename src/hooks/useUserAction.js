import { asyncAddUser } from '../states/users/action.js';
import ROLE_MAPPING from '../util/api/roleMapping.js';

function useUserAction({ dispatch, username, email, role, pmId, bpId, emptyInput, setPageIndex }) {
  const onAddUser = async () => {
    const user = {
      nama: username,
      email,
      role: ROLE_MAPPING[role],
      ...(role === 'PM' && {
        projectManagerId: pmId,
      }),
      ...(role === 'BP' && {
        businessPartnerId: bpId,
      }),
    };

    try {
      await dispatch(asyncAddUser(user));

      emptyInput();
      setPageIndex(0);

      return true;
    }
    catch (error) {
      alert(error.message || 'Gagal menambahkan Pengguna. Silakan coba lagi.');

      return false;
    }
  };

  return {
    onAddUser,
  };
}

export default useUserAction;