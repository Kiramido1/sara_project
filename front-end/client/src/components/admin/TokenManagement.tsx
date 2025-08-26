import React, { useState, useEffect } from 'react';

interface TokenManagementProps {
  className?: string;
}

interface TokenStats {
  totalUsers: number;
  activeTokens: number;
  expiredTokens: number;
  tokensNeedingRefresh: number;
  platformBreakdown: {
    facebook: {
      total: number;
      active: number;
      expired: number;
    };
    instagram: {
      total: number;
      active: number;
      expired: number;
    };
  };
}

interface BulkRefreshResult {
  total: number;
  successful: number;
  failed: number;
  results: Array<{
    platform: string;
    userId: string;
    success: boolean;
    error?: string;
  }>;
}

const TokenManagement: React.FC<TokenManagementProps> = ({ className = '' }) => {
  const [tokenStats, setTokenStats] = useState<TokenStats | null>(null);
  const [bulkRefreshResult, setBulkRefreshResult] = useState<BulkRefreshResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'bulk-refresh' | 'scheduling'>('overview');

  const fetchTokenStats = async () => {
    try {
      const response = await fetch('/auth/token-stats', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch token statistics');
      }

      const data = await response.json();
      setTokenStats(data.data);
    } catch (err: any) {
      console.error('Failed to fetch token statistics:', err);
      setError(err.message);
    }
  };

  const triggerBulkRefresh = async () => {
    if (!confirm('Are you sure you want to refresh all expired tokens? This may take some time.')) {
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/auth/bulk-refresh', {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to trigger bulk token refresh');
      }

      const data = await response.json();
      setBulkRefreshResult(data.data);
      alert(`Bulk refresh completed: ${data.data.successful} successful, ${data.data.failed} failed`);
    } catch (err: any) {
      console.error('Failed to trigger bulk token refresh:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const scheduleAutomaticRefresh = async () => {
    try {
      const response = await fetch('/auth/schedule-refresh', {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to schedule automatic token refresh');
      }

      const data = await response.json();
      alert('Automatic token refresh scheduled successfully');
    } catch (err: any) {
      console.error('Failed to schedule automatic token refresh:', err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTokenStats();
  }, []);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getStatusColor = (active: number, expired: number) => {
    const ratio = active / (active + expired);
    if (ratio >= 0.8) return 'text-green-600';
    if (ratio >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (isLoading) {
    return (
      <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Token Management</h2>
        <p className="text-gray-600">Manage social media access tokens and refresh schedules</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('bulk-refresh')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'bulk-refresh'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Bulk Refresh
          </button>
          <button
            onClick={() => setActiveTab('scheduling')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'scheduling'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Scheduling
          </button>
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          {tokenStats ? (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-blue-600">Total Users</p>
                      <p className="text-2xl font-bold text-blue-900">{formatNumber(tokenStats.totalUsers)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-green-600">Active Tokens</p>
                      <p className="text-2xl font-bold text-green-900">{formatNumber(tokenStats.activeTokens)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-red-600">Expired Tokens</p>
                      <p className="text-2xl font-bold text-red-900">{formatNumber(tokenStats.expiredTokens)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-yellow-600">Need Refresh</p>
                      <p className="text-2xl font-bold text-yellow-900">{formatNumber(tokenStats.tokensNeedingRefresh)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Platform Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Facebook */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-blue-700">Total:</span>
                      <span className="font-semibold">{formatNumber(tokenStats.platformBreakdown.facebook.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Active:</span>
                      <span className="font-semibold text-green-600">{formatNumber(tokenStats.platformBreakdown.facebook.active)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-700">Expired:</span>
                      <span className="font-semibold text-red-600">{formatNumber(tokenStats.platformBreakdown.facebook.expired)}</span>
                    </div>
                    <div className="pt-2">
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(tokenStats.platformBreakdown.facebook.active / tokenStats.platformBreakdown.facebook.total) * 100}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-1 ${getStatusColor(tokenStats.platformBreakdown.facebook.active, tokenStats.platformBreakdown.facebook.expired)}`}>
                        {Math.round((tokenStats.platformBreakdown.facebook.active / tokenStats.platformBreakdown.facebook.total) * 100)}% Active
                      </p>
                    </div>
                  </div>
                </div>

                {/* Instagram */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-purple-900 mb-3 flex items-center">
                    <svg className="w-5 h-5 text-purple-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    Instagram
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-purple-700">Total:</span>
                      <span className="font-semibold">{formatNumber(tokenStats.platformBreakdown.instagram.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Active:</span>
                      <span className="font-semibold text-green-600">{formatNumber(tokenStats.platformBreakdown.instagram.active)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-700">Expired:</span>
                      <span className="font-semibold text-red-600">{formatNumber(tokenStats.platformBreakdown.instagram.expired)}</span>
                    </div>
                    <div className="pt-2">
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${(tokenStats.platformBreakdown.instagram.active / tokenStats.platformBreakdown.instagram.total) * 100}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-1 ${getStatusColor(tokenStats.platformBreakdown.instagram.active, tokenStats.platformBreakdown.instagram.expired)}`}>
                        {Math.round((tokenStats.platformBreakdown.instagram.active / tokenStats.platformBreakdown.instagram.total) * 100)}% Active
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refresh Button */}
              <div className="text-center">
                <button
                  onClick={fetchTokenStats}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Refresh Statistics
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No token statistics available</p>
              <button
                onClick={fetchTokenStats}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Load Statistics
              </button>
            </div>
          )}
        </div>
      )}

      {/* Bulk Refresh Tab */}
      {activeTab === 'bulk-refresh' && (
        <div className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">Bulk Token Refresh</h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>This will attempt to refresh all expired tokens across all platforms. This operation may take several minutes depending on the number of tokens.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={triggerBulkRefresh}
              disabled={isLoading}
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg font-medium"
            >
              {isLoading ? 'Processing...' : 'Start Bulk Token Refresh'}
            </button>
          </div>

          {/* Results Display */}
          {bulkRefreshResult && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Bulk Refresh Results</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">{bulkRefreshResult.total}</p>
                  <p className="text-sm text-gray-600">Total Processed</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{bulkRefreshResult.successful}</p>
                  <p className="text-sm text-gray-600">Successful</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-red-600">{bulkRefreshResult.failed}</p>
                  <p className="text-sm text-gray-600">Failed</p>
                </div>
              </div>

              {/* Detailed Results */}
              {bulkRefreshResult.results.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Detailed Results:</h4>
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {bulkRefreshResult.results.map((result, index) => (
                      <div key={index} className={`p-2 rounded text-sm ${
                        result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        <span className="font-medium">{result.platform}:</span> {result.userId} - 
                        {result.success ? ' Success' : ` Failed: ${result.error}`}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Scheduling Tab */}
      {activeTab === 'scheduling' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Automatic Token Refresh</h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>Configure automatic token refresh schedules to ensure tokens are renewed before they expire.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Current Schedule</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Daily token health check at 2:00 AM</p>
                <p>• Weekly bulk refresh on Sundays at 3:00 AM</p>
                <p>• Hourly monitoring for critical tokens</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Schedule Management</h4>
              <div className="space-y-3">
                <button
                  onClick={scheduleAutomaticRefresh}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Schedule
                </button>
                <button className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  View Cron Jobs
                </button>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Benefits of Automatic Scheduling</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Prevents token expiration and service disruptions</li>
              <li>• Reduces manual maintenance overhead</li>
              <li>• Ensures consistent API access across all platforms</li>
              <li>• Automatic error handling and retry mechanisms</li>
            </ul>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">Error: {error}</p>
          <button
            onClick={() => setError(null)}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};

export default TokenManagement;

