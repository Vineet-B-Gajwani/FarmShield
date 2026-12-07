import React, { useState } from 'react';
import {
  MdNotifications, MdSearch, MdDelete, MdMarkEmailRead,
  MdWarning, MdInfo, MdCheckCircle, MdNotificationsNone,
} from 'react-icons/md';
import { mockNotifications } from '../../data/mockData';
import toast from 'react-hot-toast';

const categoryConfig = {
  'Disease Outbreak': { color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', dot: 'bg-red-500' },
  'Medicine Expiry': { color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400', dot: 'bg-orange-500' },
  'Vaccination Reminder': { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', dot: 'bg-blue-500' },
  'Compliance Reminder': { color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', dot: 'bg-yellow-500' },
  'Government Advisory': { color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400', dot: 'bg-purple-500' },
};

const priorityConfig = {
  High: { class: 'badge-red', icon: MdWarning },
  Medium: { class: 'badge-yellow', icon: MdInfo },
  Low: { class: 'badge-green', icon: MdCheckCircle },
};

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const markRead = (id) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotif = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    toast.success('Notification deleted');
  };

  const filtered = notifications.filter((n) => {
    const s = search.toLowerCase();
    const matchSearch = n.title.toLowerCase().includes(s) || n.description.toLowerCase().includes(s);
    const matchCat = filterCategory === 'All' || n.category === filterCategory;
    const matchPri = filterPriority === 'All' || n.priority === filterPriority;
    const matchUnread = !showUnreadOnly || !n.is_read;
    return matchSearch && matchCat && matchPri && matchUnread;
  });

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const categories = ['All', 'Disease Outbreak', 'Medicine Expiry', 'Vaccination Reminder', 'Compliance Reminder', 'Government Advisory'];

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' +
      d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2">
            <MdNotifications className="text-primary-600" /> Notifications
            {unreadCount > 0 && (
              <span className="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">{unreadCount}</span>
            )}
          </h1>
          <p className="section-subtitle">{unreadCount} unread · {notifications.length} total</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary text-sm">
            <MdMarkEmailRead /> Mark All Read
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: notifications.length, color: 'text-gray-800 dark:text-gray-100' },
          { label: 'Unread', value: unreadCount, color: 'text-red-600 dark:text-red-400' },
          { label: 'High Priority', value: notifications.filter((n) => n.priority === 'High').length, color: 'text-orange-600 dark:text-orange-400' },
          { label: 'Outbreak Alerts', value: notifications.filter((n) => n.category === 'Disease Outbreak').length, color: 'text-red-600 dark:text-red-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <p className={`text-2xl font-black ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input className="input pl-9" placeholder="Search notifications..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="select w-full sm:w-44" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
              <option value="All">All Priorities</option>
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
            <label className="flex items-center gap-2 cursor-pointer px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <input
                type="checkbox"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="w-4 h-4 accent-primary-600"
              />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">Unread only</span>
            </label>
          </div>

          {/* Category filter tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${filterCategory === cat ? 'bg-primary-600 text-white shadow-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card text-center py-16">
            <MdNotificationsNone className="text-6xl text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 font-medium">No notifications found</p>
            <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : filtered.map((n) => {
          const cat = categoryConfig[n.category] || categoryConfig['Government Advisory'];
          const pri = priorityConfig[n.priority] || priorityConfig.Low;
          const PriIcon = pri.icon;

          return (
            <div
              key={n.id}
              className={`card card-hover transition-all duration-200 cursor-pointer ${!n.is_read ? 'border-l-4 border-l-primary-500 bg-primary-50/30 dark:bg-primary-900/10' : ''}`}
              onClick={() => markRead(n.id)}
            >
              <div className="flex items-start gap-4">
                {/* Category dot */}
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${cat.color}`}>
                  <MdNotifications className="text-xl" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className={`font-bold text-sm ${!n.is_read ? 'text-gray-900 dark:text-gray-50' : 'text-gray-700 dark:text-gray-300'}`}>
                          {n.title}
                        </h3>
                        {!n.is_read && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{n.description}</p>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${cat.color}`}>{n.category}</span>
                        <span className={`${pri.class} flex items-center gap-1`}>
                          <PriIcon className="text-sm" /> {n.priority}
                        </span>
                        <span className="text-xs text-gray-400">{formatDate(n.created_at)}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!n.is_read && (
                        <button
                          onClick={(e) => { e.stopPropagation(); markRead(n.id); }}
                          title="Mark as read"
                          className="p-1.5 rounded-lg text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                        >
                          <MdMarkEmailRead className="text-lg" />
                        </button>
                      )}
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                        title="Delete"
                        className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <MdDelete className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;
