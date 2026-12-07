export const notificationService = {
  getNotifications: async () => {
    return Promise.resolve([
      { id: 1, message: 'New farm request from Anil Sharma', read: false, createdAt: '2026-07-15T08:00:00Z' },
      { id: 2, message: 'Monthly report is ready', read: true, createdAt: '2026-07-14T10:00:00Z' }
    ]);
  }
};
