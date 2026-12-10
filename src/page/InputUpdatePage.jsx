import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import InputUpdateComponent from '../components/UpdatePage/InputUpdateComponent.jsx';
import MessagePreviewComponent from '../components/UpdatePage/MessagePreviewComponent.jsx';
import { asyncGetUpdates } from '../states/updates/action.js';
import updateApi from '../util/api/updateApi.js';
import projectApi from '../util/api/projectApi.js';
import UpdatePageHeaderComponent from '../components/UpdatePage/UpdatePageHeaderComponent.jsx';
import useUpdateItem from '../hooks/useUpdateItem.js';
import UpdateHistoryPanelComponent from '../components/UpdatePage/UpdateHistoryPanelComponent.jsx';

function InputUpdatePage() {
  const updates = useSelector((states) => states.updates);
  const dispatch = useDispatch();

  const [projects, setProjects] = useState([]);
  const [historyProjectId, setHistoryProjectId] = useState('');

  const {
    items,
    message,
    setMessage,
    onAddItem,
    onRemoveItem,
    onChangeItem,
    onResetInput,
    getPayloads,
  } = useUpdateItem(projects);

  const projectOptions = useMemo(() => {
    return projects
      .filter((project) => project.status !== 'SELESAI')
      .map((project) => ({
        id: project.id,
        value: `${project.nama} (${project.kodeProject || '-'})`,
      }));
  }, [projects]);

  useEffect(() => {
    const getProjects = async () => {
      try {
        const response = await projectApi.getProjects({
          page: 1,
          limit: 100
        });
        setProjects(response.data);
      }
      catch (error) {
        alert(`Gagal mengambil data project: ${error}`);
      }
    };

    getProjects();
  }, []);

  useEffect(() => {
    const getUpdate = () => {
      if (historyProjectId || projectOptions.length === 0) return;

      const firstProject = projectOptions[0];

      setHistoryProjectId(firstProject.id);
      dispatch(asyncGetUpdates(firstProject.id));
    };

    getUpdate();
  }, [dispatch, projects, historyProjectId, projectOptions]);

  const onHistoryProjectChange = (projectLabel) => {
    const selectedProject = projects.find(
      (project) =>
        `${project.nama} (${project.kodeProject || '-'})` === projectLabel
    );

    if (!selectedProject) return;

    setHistoryProjectId(selectedProject.id);
    dispatch(asyncGetUpdates(selectedProject.id));
  };

  const onGetMessage = async () => {
    try {
      const payloads = getPayloads();
      const previewText = await updateApi.previewUpdate(payloads);
      setMessage(previewText);
    }
    catch (error) {
      alert(error.message);
    }
  };

  const onCreateUpdate = async () => {
    try {
      const payloads = getPayloads();
      await updateApi.addUpdate(payloads);
      onResetInput();

      if (historyProjectId) {
        dispatch(asyncGetUpdates(historyProjectId));
      }
    }
    catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="input-update">
      <UpdatePageHeaderComponent />
      <div className="input-update__main">
        <div className="input-update__input-section">
          <InputUpdateComponent
            items={items}
            projects={projects}
            onChangeItem={onChangeItem}
            onAddItem={onAddItem}
            onRemoveItem={onRemoveItem}
            onResetInput={onResetInput}
            onCreateUpdate={onCreateUpdate}/>
          <MessagePreviewComponent
            message={message}
            onGetMessage={onGetMessage} />
        </div>
        <UpdateHistoryPanelComponent
          updates={updates}
          projectOptions={projectOptions}
          historyProjectId={historyProjectId}
          onHistoryProjectChange={onHistoryProjectChange}
        />
      </div>
    </section>
  );
}

export default InputUpdatePage;