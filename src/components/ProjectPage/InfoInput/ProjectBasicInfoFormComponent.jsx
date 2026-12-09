import React from 'react';
import PropTypes from 'prop-types';
import GeneralInputComponent from '../../input/GeneralInputComponent.jsx';
import DropdownInputComponent from '../../input/DropdownInputComponent.jsx';
import { formatLabel } from '../../../util/util.js';

function ProjectBasicInfoFormComponent({ type, projectInfo, enums }) {
  const {
    code, onCodeChange,
    name, onNameChange,
    description, onDescChange,
    category, setCategory,
    status, setStatus,
    priority, setPriority,
  } = projectInfo;

  return (
    <div className="project-info__inputs">
      <div>
        <GeneralInputComponent
          id="code"
          label="Kode Project"
          type="text"
          placeholder="PRJ-XXX"
          value={code}
          disabled={type === 'New'}
          onChange={onCodeChange}/>
      </div>
      <div>
        <GeneralInputComponent
          id="name"
          label="Nama Project"
          type="text"
          placeholder="Nama Project"
          value={name}
          onChange={onNameChange}/>
      </div>
      <div className="project-info__input-wide">
        <GeneralInputComponent
          id="desc"
          label="Deskripsi Project"
          type="text"
          placeholder="Deskripsi Singkat Project"
          value={description}
          onChange={onDescChange}/>
      </div>
      <DropdownInputComponent
        id="category"
        label="Kategori Project"
        placeholder="Kategori Project"
        value={category}
        onValueChange={setCategory}
        options={(enums?.kategori || []).map((item) => ({
          id: item,
          value: item.replaceAll('_', ' ')
        }))}
      />
      <DropdownInputComponent
        id="status"
        label="Status Project"
        placeholder="Status Project"
        value={status}
        onValueChange={setStatus}
        options={(enums?.status || []).map((item) => ({
          id: item,
          value: formatLabel(item)
        }))}
      />
      <DropdownInputComponent
        id="priority"
        label="Prioritas"
        placeholder="Prioritas Project"
        value={priority}
        onValueChange={setPriority}
        options={(enums?.prioritas || []).map((item) => ({
          id: item,
          value: formatLabel(item)
        }))}
      />
    </div>
  );
}

ProjectBasicInfoFormComponent.propTypes = {
  type: PropTypes.string.isRequired,
  isEdit: PropTypes.bool.isRequired,
  projectInfo: PropTypes.shape({
    code: PropTypes.string,
    onCodeChange: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    onNameChange: PropTypes.func.isRequired,
    description: PropTypes.string.isRequired,
    onDescChange: PropTypes.func.isRequired,
    category: PropTypes.string.isRequired,
    setCategory: PropTypes.func.isRequired,
    status: PropTypes.string.isRequired,
    setStatus: PropTypes.func.isRequired,
    priority: PropTypes.string.isRequired,
    setPriority: PropTypes.func.isRequired,
  }).isRequired,
  enums: PropTypes.shape({
    kategori: PropTypes.arrayOf(PropTypes.string),
    status: PropTypes.arrayOf(PropTypes.string),
    prioritas: PropTypes.arrayOf(PropTypes.string),
  }),
};

export default ProjectBasicInfoFormComponent;