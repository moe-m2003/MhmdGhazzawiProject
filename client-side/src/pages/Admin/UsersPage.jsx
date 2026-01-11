import React, { useEffect, useState, useRef } from 'react';
import { fetchAllUsers, deleteUser as deleteUserService } from '../../services/userService';
import { FaTrash, FaSpinner, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';
import LoadingBar from '../../components/LoadingBar';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Popup context
  const { showPopup } = usePopup();
  const pendingDeleteId = useRef(null);

  // Delete user handler with unified popup
  const handleDeleteUser = (userId) => {
    pendingDeleteId.current = userId;
    showPopup({
      type: POPUP_TYPES.WARNING,
      title: 'Delete User',
      message: 'Are you sure you want to delete this user?',
      duration: 0,
      onClose: () => { pendingDeleteId.current = null; },
      actions: [
        {
          label: 'Delete',
          style: 'danger',
          onClick: async () => {
            setDeletingUserId(userId);
            setError(null);
            try {
              await deleteUserService(userId);
              setUsers((prev) => prev.filter((user) => user._id !== userId));
              showPopup({ type: POPUP_TYPES.SUCCESS, title: 'User Deleted', message: 'User was deleted successfully.' });
            } catch (err) {
              setError(err?.response?.data?.error || 'Failed to delete user');
              showPopup({ type: POPUP_TYPES.ERROR, title: 'Delete Failed', message: err?.response?.data?.error || 'Failed to delete user.' });
            } finally {
              setDeletingUserId(null);
            }
          },
        },
        {
          label: 'Cancel',
          style: 'secondary',
          onClick: () => {},
        },
      ],
    });
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetchAllUsers();
        setUsers(res.data);
        setFilteredUsers(res.data.filter(user => user.role === 'user'));
      } catch (err) {
        setError('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users
      .filter(user => user.role === 'user')
      .filter(user => 
        user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.country?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  if (loading) {
    return <LoadingBar />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">Users Management</h1>
          <p className="text-blue-100 mt-1">Manage and monitor user accounts</p>
        </div>
      </div>

      {/* Search and Stats Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-blue-600">{filteredUsers.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div key={user._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-white p-2 rounded-full">
                    <FaUser className="text-blue-600 text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold">{user.fullName}</h3>
                </div>
                <button
                  onClick={() => handleDeleteUser(user._id)}
                  disabled={deletingUserId === user._id}
                  className={`p-2 rounded-full hover:bg-white/20 transition-colors ${
                    deletingUserId === user._id ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  title="Delete User"
                >
                  {deletingUserId === user._id ? (
                    <FaSpinner className="animate-spin h-5 w-5" />
                  ) : (
                    <FaTrash className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-gray-400" />
                <p className="text-gray-600">{user.email}</p>
              </div>
              {user.phone && (
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-gray-400" />
                  <p className="text-gray-600">{user.phone}</p>
                </div>
              )}
              {user.country && (
                <div className="flex items-center space-x-3">
                  <FaGlobe className="text-gray-400" />
                  <p className="text-gray-600">{user.country}</p>
                </div>
              )}
              {user.address && (
                <div className="flex items-center space-x-3">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <p className="text-gray-600">{user.address}</p>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <FaCalendarAlt className="text-gray-400" />
                <p className="text-gray-600">
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-gray-500">No users found</p>
        </div>
      )}
    </div>
  );
}

export default UsersPage;
