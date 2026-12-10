import { useState } from 'react';
import { createEmptyItem, createUpdatePayloads } from '../util/updateItemFactory.js';

function useUpdateItem(projects) {
  const [items, setItems] = useState(() => [
    createEmptyItem()
  ]);
  const [message, setMessage] = useState('');

  const onAddItem = () => {
    if (items.length >= 10) return;

    setItems((prev) => [
      ...prev,
      createEmptyItem()
    ]);
  };

  const onRemoveItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const onChangeItem = (index, field, event) => {
    const value = event?.target
      ? event.target.value
      : event;

    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;

        if (field === 'name') {
          const selectedProject = projects.find((project) => project.nama === value);
          return {
            ...item,
            name: value,
            status: selectedProject?.status || '',
            pic: selectedProject?.ownerPic || '',
            deadline: selectedProject?.targetGoLive?.split('T')[0] || '',
          };
        }

        return {
          ...item,
          [field]: value,
        };
      })
    );
  };

  const onResetInput = () => {
    setItems([createEmptyItem()]);
    setMessage('');
  };

  const getPayloads = () => {
    return createUpdatePayloads(items, projects);
  };

  return {
    items,
    message,
    setMessage,
    onAddItem,
    onRemoveItem,
    onChangeItem,
    onResetInput,
    getPayloads,
  };
}

export default useUpdateItem;