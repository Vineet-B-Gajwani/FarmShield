export const userService = {
  getProfile: async () => {
    return Promise.resolve({
      id: '1',
      name: 'Dr. John Doe',
      email: 'john.doe@example.com',
      role: 'veterinarian',
      specialization: 'Large Animals',
      experience: '10 Years'
    });
  }
};
