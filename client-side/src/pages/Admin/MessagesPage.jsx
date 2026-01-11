import React, { useEffect, useState } from 'react';
import { fetchAllMessages, markMessageAsRead, deleteMessage } from '../../services/messageService';
import LoadingBar from '../../components/LoadingBar';
import { FaTrash, FaEnvelopeOpen, FaSpinner, FaEnvelope, FaUser, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMessages, setFilteredMessages] = useState([]);
  const { showPopup } = usePopup();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const res = await fetchAllMessages();
        setMessages(res.data);
        setFilteredMessages(res.data);
      } catch (err) {
        setError('Failed to fetch messages');
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  useEffect(() => {
    const filtered = messages.filter(msg => 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMessages(filtered);
  }, [searchTerm, messages]);

  const handleMarkAsRead = async (msgId) => {
    setUpdatingId(msgId);
    try {
      await markMessageAsRead(msgId);
      setMessages(prev => prev.map(m => m._id === msgId ? { ...m, status: 'read' } : m));
      showPopup({ type: POPUP_TYPES.SUCCESS, title: 'Marked as Read', message: 'Message marked as read.' });
    } catch (err) {
      showPopup({ type: POPUP_TYPES.ERROR, title: 'Failed', message: 'Could not update message status.' });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (msgId) => {
    setDeletingId(msgId);
    try {
      await deleteMessage(msgId);
      setMessages(prev => prev.filter(m => m._id !== msgId));
      showPopup({ type: POPUP_TYPES.SUCCESS, title: 'Deleted', message: 'Message deleted successfully.' });
    } catch (err) {
      showPopup({ type: POPUP_TYPES.ERROR, title: 'Failed', message: 'Could not delete message.' });
    } finally {
      setDeletingId(null);
    }
  };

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
          <h1 className="text-2xl font-bold">Messages</h1>
          <p className="text-blue-100 mt-1">Manage and respond to user messages</p>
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
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">Total Messages</p>
              <p className="text-2xl font-bold text-blue-600">{filteredMessages.length}</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">Unread</p>
              <p className="text-2xl font-bold text-yellow-600">
                {filteredMessages.filter(msg => msg.status === 'unread').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredMessages.map((msg) => (
          <div 
            key={msg._id} 
            className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow ${
              msg.status === 'unread' ? 'border-l-4 border-blue-500' : ''
            }`}
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    msg.status === 'unread' ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    <FaEnvelope className={`text-xl ${
                      msg.status === 'unread' ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {msg.name}{msg.surname ? ` ${msg.surname}` : ''}
                    </h3>
                    <p className="text-gray-500">{msg.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleMarkAsRead(msg._id)}
                    disabled={updatingId === msg._id || msg.status === 'read'}
                    className={`p-2 rounded-full hover:bg-blue-50 transition-colors ${
                      updatingId === msg._id || msg.status === 'read' ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    title="Mark as Read"
                  >
                    {updatingId === msg._id ? (
                      <FaSpinner className="animate-spin h-5 w-5 text-blue-600" />
                    ) : (
                      <FaEnvelopeOpen className="h-5 w-5 text-blue-600" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    disabled={deletingId === msg._id}
                    className={`p-2 rounded-full hover:bg-red-50 transition-colors ${
                      deletingId === msg._id ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    title="Delete Message"
                  >
                    {deletingId === msg._id ? (
                      <FaSpinner className="animate-spin h-5 w-5 text-red-600" />
                    ) : (
                      <FaTrash className="h-5 w-5 text-red-600" />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">{msg.message}</p>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <FaCalendarAlt className="text-gray-400" />
                    <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    msg.status === 'unread' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {msg.status.charAt(0).toUpperCase() + msg.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMessages.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-gray-500">No messages found</p>
        </div>
      )}
    </div>
  );
}

export default MessagesPage;
