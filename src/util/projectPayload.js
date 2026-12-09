import { getIdByName } from './util.js';

export const createProjectPayload = ({ form, pms, bps, units, documents }) => {
  return {
    kategori: form.category.trim().replace(/\s+/g, '_'),
    jenis: form.projectType.toUpperCase(),
    kodeProject: form.code,
    nama: form.name,
    deskripsi: form.description,
    pmId: getIdByName(pms, form.pm),
    bpId: getIdByName(bps, form.bp),
    unitId: getIdByName(units, form.requestingUnit),
    unitKerjaDeveloper: form.workingUnits,
    ownerPic: form.owner,
    tanggalProject: form.projectDate,
    targetGoLive: form.targetGoLive,
    prioritas: form.priority.toUpperCase(),
    status: form.status.toUpperCase().replace(/\s+/g, '_'),
    deliveryPhases: form.stagesHistory.map((item) => ({
      phase: item.phase,
      tanggalRencana: item.tanggalRencana || null,
      tanggalRealisasi: item.tanggalRealisasi || null,
      catatan: item.catatan || null,
    })),
    newDocuments: documents.filter(
      (document) => document instanceof File
    ),
  };
};

export const createProjectReviewData = ({ form, documents }) => {
  return {
    jenis: form.projectType,
    kodeProject: form.code,
    nama: form.name,
    deskripsi: form.description,
    kategori: form.category,
    status: form.status,
    prioritas: form.priority,
    pm: form.pm,
    bp: form.bp,
    unitPengusul: form.requestingUnit,
    ownerPic: form.owner,
    unitKerjaDeveloper: form.workingUnits,
    tanggalProject: form.projectDate,
    targetGoLive: form.targetGoLive,
    stages: form.stagesHistory,
    documents,
  };
};