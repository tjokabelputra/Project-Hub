export function getTodayDate() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');
}

export function createEmptyItem() {
  return {
    key: crypto.randomUUID(),
    date: getTodayDate(),
    name: '',
    status: '',
    pic: '',
    progress: '',
    issue: '',
    nextStep: '',
    deadline: '',
  };
}

export function createUpdatePayloads(items, projects) {
  const payloads = items.map((item) => {
    const selectedProject = projects.find((project) => project.nama === item.name);

    if (!selectedProject) {
      throw new Error(`Project ${item.name || ''} tidak ditemukan.`);
    }

    return {
      projectId: selectedProject.id,
      status: item.status || undefined,
      aktivitas: item.progress || null,
      kendala: item.issue || null,
      nextAction: item.nextStep || null,
    };
  });

  const projectIds = payloads.map((item) => item.projectId);

  if (new Set(projectIds).size !== projectIds.length) {
    throw new Error('Project yang dipilih tidak boleh duplikat.');
  }

  return payloads;
}