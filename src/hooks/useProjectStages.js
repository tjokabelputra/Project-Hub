function useProjectStages({ setStagesHistory }) {
  const handleStageChange = (phase, field, value) => {
    setStagesHistory((prev) => {
      const existingStage = prev.find(
        (item) => item.phase === phase
      );

      if (existingStage) {
        return prev.map((item) =>
          item.phase === phase
            ? { ...item, [field]: value }
            : item
        );
      }

      return [
        ...prev,
        {
          phase,
          tanggalRencana: null,
          tanggalRealisasi: null,
          catatan: null,
          [field]: value,
        },
      ];
    });
  };

  return {
    handleStageChange
  };
}

export default useProjectStages;