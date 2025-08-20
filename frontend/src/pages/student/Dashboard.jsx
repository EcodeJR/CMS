import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/axios';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { data } = useQuery({
    queryKey: ['my-complaints'],
    queryFn: async () => (await api.get('/complaints')).data.data
  });

  return (
    <div className="p-4 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Complaints</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage your submitted complaints</p>
        </div>
        <Link 
          to="/me/new" 
          className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm text-sm font-medium flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          New Complaint
        </Link>
      </div>
      
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <ul className="divide-y divide-gray-200">
          {data?.items?.map(complaint => (
            <li key={complaint._id} className="p-4 hover:bg-gray-50">
              <div className="flex justify-between">
                <div className="flex-1 min-w-0">
                  <Link to={`/me/complaints/${complaint._id}`} className="block">
                    <h3 className="text-lg font-medium text-indigo-600 truncate">{complaint.subject}</h3>
                    <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' : 
                          complaint.status === 'InProgress' ? 'bg-blue-100 text-blue-800' : 
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {complaint.status}
                        </span>
                      </div>
                      <div>Priority: {complaint.priority}</div>
                      <div>Department: {complaint.department}</div>
                      <div>Created: {new Date(complaint.createdAt).toLocaleDateString()}</div>
                    </div>
                  </Link>
                </div>
                <div className="ml-4 flex-shrink-0 flex items-center">
                  <Link 
                    to={`/me/complaints/${complaint._id}#comments`}
                    className="text-gray-400 hover:text-gray-500 p-2 rounded-full hover:bg-gray-100"
                    title="View comments"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.84 8.84 0 01-4.484-.99L2 18l1.338-3.123C2.493 13.767 2 12.434 2 11c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
              {complaint.attachments?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {complaint.attachments.map((file, index) => (
                    <a 
                      key={index} 
                      href={file.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {file.name}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
          {data?.items?.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <p>No complaints found. Click "New Complaint" to create one.</p>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}
