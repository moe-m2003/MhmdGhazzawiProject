import React, { useEffect, useState } from 'react';
import { fetchAllReports, updateReportStatus, deleteReport } from '../../services/reportService';
import LoadingBar from '../../components/LoadingBar';
import { FaTrash, FaEdit, FaSpinner, FaUser, FaExclamationTriangle, FaMapMarkerAlt, FaGlobe, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { usePopup, POPUP_TYPES } from '../../context/PopupContext';



function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredReports, setFilteredReports] = useState([]);
  const { showPopup } = usePopup();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const res = await fetchAllReports();
        setReports(res.data);
        setFilteredReports(res.data);
      } catch (err) {
        setError('Failed to fetch reports');
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  useEffect(() => {
    const filtered = reports.filter(report => 
      report.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.country?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredReports(filtered);
  }, [searchTerm, reports]);

  const handleStatusUpdate = async (reportId, newStatus) => {
    setUpdatingId(reportId);
    try {
      await updateReportStatus(reportId, newStatus);
      setReports(prev => prev.map(r => r._id === reportId ? { ...r, status: newStatus } : r));
      showPopup({ type: POPUP_TYPES.SUCCESS, title: 'Status Updated', message: `Report status updated to ${newStatus}.` });
    } catch (err) {
      showPopup({ type: POPUP_TYPES.ERROR, title: 'Failed', message: 'Could not update status.' });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (reportId) => {
    setDeletingId(reportId);
    try {
      await deleteReport(reportId);
      setReports(prev => prev.filter(r => r._id !== reportId));
      showPopup({ type: POPUP_TYPES.SUCCESS, title: 'Deleted', message: 'Report deleted successfully.' });
    } catch (err) {
      showPopup({ type: POPUP_TYPES.ERROR, title: 'Failed', message: 'Could not delete report.' });
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'low':
        return 'bg-yellow-100 text-yellow-800';
      case 'medium':
        return 'bg-blue-100 text-blue-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-blue-100 mt-1">Manage and track user reports</p>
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
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">Total Reports</p>
              <p className="text-2xl font-bold text-blue-600">{filteredReports.length}</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">
                {filteredReports.filter(report => report.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredReports.map((report) => (
          <div 
            key={report._id} 
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-full bg-blue-100">
                    <FaUser className="text-xl text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {report.user?.fullName || 'Anonymous User'}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(report.urgency)}`}>
                        {report.urgency.charAt(0).toUpperCase() + report.urgency.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      showPopup({
                        type: POPUP_TYPES.INFO,
                        title: 'Change Report Status',
                        message: 'Select a new status for this report:',
                        duration: 0,
                        actions: [
                          {
                            label: 'Pending',
                            style: 'bg-yellow-500 hover:bg-yellow-600 text-white',
                            onClick: () => handleStatusUpdate(report._id, 'pending')
                          },
                          {
                            label: 'In Progress',
                            style: 'bg-blue-500 hover:bg-blue-600 text-white',
                            onClick: () => handleStatusUpdate(report._id, 'in-progress')
                          },
                          {
                            label: 'Resolved',
                            style: 'bg-green-500 hover:bg-green-600 text-white',
                            onClick: () => handleStatusUpdate(report._id, 'resolved')
                          }
                        ]
                      });
                    }}
                    disabled={updatingId === report._id}
                    className={`p-2 rounded-full hover:bg-blue-50 transition-colors ${
                      updatingId === report._id ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    title="Edit Status"
                  >
                    {updatingId === report._id ? (
                      <FaSpinner className="animate-spin h-5 w-5 text-blue-600" />
                    ) : (
                      <FaEdit className="h-5 w-5 text-blue-600" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(report._id)}
                    disabled={deletingId === report._id}
                    className={`p-2 rounded-full hover:bg-red-50 transition-colors ${
                      deletingId === report._id ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    title="Delete Report"
                  >
                    {deletingId === report._id ? (
                      <FaSpinner className="animate-spin h-5 w-5 text-red-600" />
                    ) : (
                      <FaTrash className="h-5 w-5 text-red-600" />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">{report.message}</p>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-gray-500 space-y-2 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  {report.address && (
                    <div className="flex items-center space-x-2">
                      <FaMapMarkerAlt className="text-gray-400" />
                      <span>{report.address}</span>
                    </div>
                  )}
                  {report.country && (
                    <div className="flex items-center space-x-2">
                      <FaGlobe className="text-gray-400" />
                      <span>{report.country}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <FaCalendarAlt className="text-gray-400" />
                  <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <p className="text-gray-500">No reports found</p>
        </div>
      )}
    </div>
  );
}

export default ReportsPage;
