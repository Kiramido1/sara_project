import React, { useState, useEffect } from 'react';

interface SocialMediaDataProps {
  className?: string;
}

interface FacebookData {
  user: any;
  pages: any[];
  businessAccounts: any[];
  adAccounts: any[];
}

interface InstagramData {
  user: any;
  media: any[];
  businessAccountInfo: any;
  mediaInsights: any[];
}

const SocialMediaData: React.FC<SocialMediaDataProps> = ({ className = '' }) => {
  const [facebookData, setFacebookData] = useState<FacebookData | null>(null);
  const [instagramData, setInstagramData] = useState<InstagramData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'facebook' | 'instagram'>('facebook');

  const fetchFacebookData = async () => {
    try {
      const response = await fetch('/auth/facebook/comprehensive', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch Facebook data');
      }

      const data = await response.json();
      setFacebookData(data.data);
    } catch (err: any) {
      console.error('Failed to fetch Facebook data:', err);
      setError(err.message);
    }
  };

  const fetchInstagramData = async () => {
    try {
      const response = await fetch('/auth/instagram/comprehensive', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch Instagram data');
      }

      const data = await response.json();
      setInstagramData(data.data);
    } catch (err: any) {
      console.error('Failed to fetch Instagram data:', err);
      setError(err.message);
    }
  };

  const fetchAllData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await Promise.all([fetchFacebookData(), fetchInstagramData()]);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
        <h2 className="text-2xl font-bold text-gray-900">Social Media Data</h2>
        <p className="text-gray-600">Comprehensive data from your connected social media accounts</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('facebook')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'facebook'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Facebook
          </button>
          <button
            onClick={() => setActiveTab('instagram')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'instagram'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Instagram
          </button>
        </nav>
      </div>

      {/* Facebook Tab */}
      {activeTab === 'facebook' && (
        <div>
          {facebookData ? (
            <div className="space-y-6">
              {/* User Info */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">User Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-blue-700">Name:</span>
                    <p className="text-blue-900">{facebookData.user.name}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-blue-700">ID:</span>
                    <p className="text-blue-900 font-mono">{facebookData.user.id}</p>
                  </div>
                  {facebookData.user.email && (
                    <div>
                      <span className="text-sm font-medium text-blue-700">Email:</span>
                      <p className="text-blue-900">{facebookData.user.email}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Pages */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Managed Pages ({facebookData.pages.length})
                </h3>
                {facebookData.pages.length > 0 ? (
                  <div className="space-y-3">
                    {facebookData.pages.map((page: any, index: number) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-3 bg-white">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900">{page.name}</h4>
                            <p className="text-sm text-gray-600">ID: {page.id}</p>
                            <p className="text-sm text-gray-600">Category: {page.category}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            page.verification_status === 'verified' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {page.verification_status || 'Not verified'}
                          </span>
                        </div>
                        {page.fan_count && (
                          <p className="text-sm text-gray-600 mt-2">
                            Followers: {formatNumber(page.fan_count)}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No pages found</p>
                )}
              </div>

              {/* Business Accounts */}
              <div className="bg-green-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-green-900 mb-3">
                  Business Accounts ({facebookData.businessAccounts.length})
                </h3>
                {facebookData.businessAccounts.length > 0 ? (
                  <div className="space-y-3">
                    {facebookData.businessAccounts.map((business: any, index: number) => (
                      <div key={index} className="border border-green-200 rounded-lg p-3 bg-white">
                        <h4 className="font-semibold text-green-900">{business.name}</h4>
                        <p className="text-sm text-green-700">ID: {business.id}</p>
                        <p className="text-sm text-green-700">Type: {business.verification_status}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-green-700">No business accounts found</p>
                )}
              </div>

              {/* Ad Accounts */}
              <div className="bg-purple-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">
                  Ad Accounts ({facebookData.adAccounts.length})
                </h3>
                {facebookData.adAccounts.length > 0 ? (
                  <div className="space-y-3">
                    {facebookData.adAccounts.map((account: any, index: number) => (
                      <div key={index} className="border border-purple-200 rounded-lg p-3 bg-white">
                        <h4 className="font-semibold text-purple-900">{account.name}</h4>
                        <p className="text-sm text-purple-700">ID: {account.id}</p>
                        <p className="text-sm text-purple-700">Status: {account.account_status}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-purple-700">No ad accounts found</p>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No Facebook data available</p>
              <button
                onClick={fetchFacebookData}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Refresh Facebook Data
              </button>
            </div>
          )}
        </div>
      )}

      {/* Instagram Tab */}
      {activeTab === 'instagram' && (
        <div>
          {instagramData ? (
            <div className="space-y-6">
              {/* User Info */}
              <div className="bg-purple-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">User Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-purple-700">Username:</span>
                    <p className="text-purple-900">{instagramData.user.username}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-700">ID:</span>
                    <p className="text-purple-900 font-mono">{instagramData.user.id}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-700">Account Type:</span>
                    <p className="text-purple-900">{instagramData.user.account_type}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-purple-700">Media Count:</span>
                    <p className="text-purple-900">{instagramData.user.media_count}</p>
                  </div>
                </div>
              </div>

              {/* Media */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Recent Media ({instagramData.media.length})
                </h3>
                {instagramData.media.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {instagramData.media.map((media: any, index: number) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-3 bg-white">
                        {media.media_url && (
                          <img 
                            src={media.media_url} 
                            alt={media.caption || 'Instagram media'} 
                            className="w-full h-32 object-cover rounded-lg mb-2"
                          />
                        )}
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {media.caption ? media.caption.substring(0, 50) + '...' : 'No caption'}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">
                          {formatDate(media.timestamp)}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs text-gray-500">
                            ❤️ {formatNumber(media.like_count || 0)}
                          </span>
                          <span className="text-xs text-gray-500">
                            💬 {formatNumber(media.comments_count || 0)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No media found</p>
                )}
              </div>

              {/* Business Account Info */}
              {instagramData.businessAccountInfo && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-green-900 mb-3">Business Account Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-green-700">Followers:</span>
                      <p className="text-green-900">{formatNumber(instagramData.businessAccountInfo.followers_count)}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-green-700">Following:</span>
                      <p className="text-green-900">{formatNumber(instagramData.businessAccountInfo.follows_count)}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-green-700">Media Count:</span>
                      <p className="text-green-900">{instagramData.businessAccountInfo.media_count}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Media Insights */}
              {instagramData.mediaInsights && instagramData.mediaInsights.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">Media Insights</h3>
                  <div className="space-y-3">
                    {instagramData.mediaInsights.map((insight: any, index: number) => (
                      <div key={index} className="border border-blue-200 rounded-lg p-3 bg-white">
                        <h4 className="font-semibold text-blue-900">Media ID: {insight.id}</h4>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                          <div>
                            <span className="text-sm font-medium text-blue-700">Impressions:</span>
                            <p className="text-blue-900">{formatNumber(insight.impressions || 0)}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-blue-700">Reach:</span>
                            <p className="text-blue-900">{formatNumber(insight.reach || 0)}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-blue-700">Engagement:</span>
                            <p className="text-blue-900">{formatNumber(insight.engagement || 0)}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-blue-700">Saved:</span>
                            <p className="text-blue-900">{formatNumber(insight.saved || 0)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No Instagram data available</p>
              <button
                onClick={fetchInstagramData}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Refresh Instagram Data
              </button>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">Error: {error}</p>
          <button
            onClick={fetchAllData}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Refresh All Button */}
      <div className="mt-6 text-center">
        <button
          onClick={fetchAllData}
          className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Refresh All Data
        </button>
      </div>
    </div>
  );
};

export default SocialMediaData;

