export const riskAssessmentService = {
  getRiskAssessments: async () => {
    return Promise.resolve([
      { id: 1, farmName: 'Green Pastures', score: 85, status: 'Safe', date: '2026-07-01' },
      { id: 2, farmName: 'Sunrise Dairy', score: 45, status: 'At Risk', date: '2026-07-10' }
    ]);
  }
};
