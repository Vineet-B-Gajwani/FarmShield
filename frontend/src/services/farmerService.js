export const farmerService = {
  getFarmers: async () => {
    return Promise.resolve([
      { id: 1, name: 'Ramesh Patel', village: 'Rampur', animalType: 'Cow', animalCount: 50 },
      { id: 2, name: 'Suresh Kumar', village: 'Shivpur', animalType: 'Buffalo', animalCount: 30 }
    ]);
  }
};
