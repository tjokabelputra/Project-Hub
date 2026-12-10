import { asyncAddUnit, asyncEditUnit } from '../states/unit/action.js';

function useUnitAction({ dispatch, id, unitName, emptyInput, setPageIndex }) {
  const onAddUnit = async () => {
    try {
      await dispatch(asyncAddUnit(unitName));

      emptyInput();
      setPageIndex(0);

      return true;
    }
    catch (error) {
      alert(error.message || 'Gagal menambahkan Unit. Silakan coba lagi.');

      return false;
    }
  };

  const onEditUnit = async () => {
    try {
      await dispatch(asyncEditUnit({ id, unitName }));

      emptyInput();
      setPageIndex(0);

      return true;
    }
    catch (error) {
      alert(error.message || 'Gagal mengedit Unit. Silakan coba lagi.');

      return false;
    }
  };

  return {
    onAddUnit,
    onEditUnit,
  };
}

export default useUnitAction;