export const medicineService = {
  getMedicines: async () => {
    return Promise.resolve([
      { id: 1, name: 'Amoxicillin', stock: 50, expiryDate: '2026-12-31', status: 'In Stock' },
      { id: 2, name: 'Ivermectin', stock: 10, expiryDate: '2026-08-15', status: 'Low Stock' },
      { id: 3, name: 'Rabies Vaccine', stock: 100, expiryDate: '2027-05-20', status: 'In Stock' }
    ]);
  }
};
