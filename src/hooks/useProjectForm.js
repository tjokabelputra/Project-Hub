import { useState } from 'react';
import useInput from './useInput.js';
import { formatLabel } from '../util/util.js';

function useProjectForm() {
  const [projectType, setProjectType] = useState('');
  const [id, setId] = useState('');
  const [code, onCodeChange, setCode] = useInput('');
  const [name, onNameChange, setName] = useInput('');
  const [description, onDescChange, setDesc] = useInput('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [pm, setPM] = useState('');
  const [bp, setBP] = useState('');
  const [requestingUnit, setUnit] = useState('');
  const [owner, onOwnerChange, setOwner] = useInput('');
  const [workingUnits, setWorkingUnits] = useState([]);
  const [projectDate, onProjectDateChange, setProjectDate] = useInput('');
  const [targetGoLive, onTargetDateChange, setTargetDate] = useInput('');
  const [stagesHistory, setStagesHistory] = useState([]);

  const resetInput = () => {
    setId('');
    setProjectType('');
    setCode('');
    setName('');
    setDesc('');
    setCategory('');
    setStatus('');
    setPriority('');
    setPM('');
    setBP('');
    setUnit('');
    setOwner('');
    setWorkingUnits([]);
    setProjectDate('');
    setTargetDate('');
    setStagesHistory([]);
  };


  const setProject = (project) => {
    setId(project.id);
    setProjectType(project.jenis);
    setCode(project.kodeProject || '');
    setName(project.nama || '');
    setDesc(project.deskripsi || '');
    setCategory(project.kategori?.replaceAll('_', ' ') || '');
    setStatus(formatLabel(project.status));
    setPriority(formatLabel(project.prioritas));
    setPM(project.pm?.nama || '');
    setBP(project.bp?.nama || '');
    setUnit(project.unitPengusul?.nama || '');
    setOwner(project.ownerPic || '');
    setWorkingUnits(project.unitKerjaDeveloper || []);
    setProjectDate(project.tanggalProject?.split('T')[0] || '');
    setTargetDate(project.targetGoLive?.split('T')[0] || '');
    setStagesHistory(
      (project.deliveryPhases || []).map((item) => ({
        id: item.id,
        phase: item.phase,
        tanggalRencana: item.tanggalRencana?.split('T')[0] || '',
        tanggalRealisasi: item.tanggalRealisasi?.split('T')[0] || '',
        catatan: item.catatan || '',
      }))
    );
  };

  return {
    id,
    setId,
    projectType,
    setProjectType,
    code,
    onCodeChange,
    setCode,
    name,
    onNameChange,
    setName,
    description,
    onDescChange,
    setDesc,
    category,
    setCategory,
    status,
    setStatus,
    priority,
    setPriority,
    pm,
    setPM,
    bp,
    setBP,
    requestingUnit,
    setUnit,
    owner,
    onOwnerChange,
    setOwner,
    workingUnits,
    setWorkingUnits,
    projectDate,
    onProjectDateChange,
    setProjectDate,
    targetGoLive,
    onTargetDateChange,
    setTargetDate,
    stagesHistory,
    setStagesHistory,
    resetInput,
    setProject,
  };
}

export default useProjectForm;