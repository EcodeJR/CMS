import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/axios';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export default function PublicComplaints() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['public-complaints'],
    queryFn: async () => (await api.get('/public/complaints')).data.data,
    // Only retry once on failure
    retry: 1,
    // Don't retry on 404 or 403 errors
    retryIf: (error) => {
      return error?.response?.status !== 404 && error?.response?.status !== 403;
    }
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-400 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">
              Failed to load public complaints. {error.message}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Public Complaints</h1>
        <p className="mt-2 text-sm text-gray-600">
          View all publicly shared complaints and their current status
        </p>
      </div>

      {data?.items?.length > 0 ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <ul className="divide-y divide-gray-200">
            {data.items.map((complaint) => (
              <li key={complaint._id} className="p-6 hover:bg-gray-50">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <Link 
                        to={`/complaints/${complaint._id}`} 
                        className="text-lg font-medium text-indigo-600 hover:text-indigo-900"
                      >
                        {complaint.subject}
                      </Link>
                      <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' : 
                        complaint.status === 'InProgress' ? 'bg-blue-100 text-blue-800' : 
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                      {complaint.description}
                    </p>
                    
                    {complaint.attachments?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {complaint.attachments.map((file, index) => (
                          <a 
                            key={index}
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            {file.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 sm:mt-0 sm:ml-4 flex flex-col sm:items-end">
                    <div className="text-sm text-gray-500">
                      {formatDistanceToNow(new Date(complaint.createdAt), { addSuffix: true })}
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                      Department: {complaint.department}
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                      Priority: {complaint.priority}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No public complaints</h3>
            <p className="mt-1 text-sm text-gray-500">
              There are currently no public complaints. Check back later for updates.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
