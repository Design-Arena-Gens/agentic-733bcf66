"use client";

import { TrendingUp, Users, Heart, MessageCircle, Share2, Eye } from "lucide-react";

export default function Analytics() {
  const platformStats = [
    {
      platform: "Instagram",
      followers: "12.5K",
      growth: "+8.2%",
      engagement: "4.5%",
      posts: 24,
      color: "from-pink-500 to-purple-600",
    },
    {
      platform: "Facebook",
      followers: "18.3K",
      growth: "+5.1%",
      engagement: "3.2%",
      posts: 18,
      color: "from-blue-500 to-blue-700",
    },
    {
      platform: "Twitter",
      followers: "8.7K",
      growth: "+12.4%",
      engagement: "2.8%",
      posts: 32,
      color: "from-sky-400 to-sky-600",
    },
    {
      platform: "LinkedIn",
      followers: "6.2K",
      growth: "+15.3%",
      engagement: "5.1%",
      posts: 12,
      color: "from-blue-600 to-blue-800",
    },
  ];

  const topPosts = [
    {
      content: "Health tips for winter season 🌟",
      platform: "Instagram",
      likes: 1243,
      comments: 87,
      shares: 45,
      reach: 15200,
    },
    {
      content: "New cardiology department opening",
      platform: "Facebook",
      likes: 982,
      comments: 124,
      shares: 89,
      reach: 12800,
    },
    {
      content: "Free health checkup camp announcement",
      platform: "Twitter",
      likes: 756,
      comments: 43,
      shares: 156,
      reach: 18500,
    },
  ];

  const engagementMetrics = [
    { label: "Total Likes", value: "24.5K", icon: Heart, color: "text-red-500" },
    { label: "Total Comments", value: "3.2K", icon: MessageCircle, color: "text-blue-500" },
    { label: "Total Shares", value: "1.8K", icon: Share2, color: "text-green-500" },
    { label: "Total Reach", value: "156K", icon: Eye, color: "text-purple-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-green-100 rounded-lg">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Analytics Overview</h2>
            <p className="text-sm text-gray-600">Track your social media performance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {engagementMetrics.map((metric, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  +12%
                </span>
              </div>
              <p className="text-sm text-gray-600">{metric.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Performance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platformStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900">{stat.platform}</h4>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  {stat.growth}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Followers</p>
                  <p className="text-xl font-bold text-gray-900">{stat.followers}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Engagement</p>
                  <p className="text-xl font-bold text-gray-900">{stat.engagement}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Posts</p>
                  <p className="text-xl font-bold text-gray-900">{stat.posts}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Avg. Reach</p>
                  <p className="text-xl font-bold text-gray-900">12.5K</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Posts</h3>
        <div className="space-y-4">
          {topPosts.map((post, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{post.content}</p>
                  <span className="inline-block mt-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {post.platform}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-red-500" />
                  <div>
                    <p className="text-xs text-gray-600">Likes</p>
                    <p className="font-semibold text-gray-900">{post.likes.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-xs text-gray-600">Comments</p>
                    <p className="font-semibold text-gray-900">{post.comments}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Share2 className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-xs text-gray-600">Shares</p>
                    <p className="font-semibold text-gray-900">{post.shares}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-xs text-gray-600">Reach</p>
                    <p className="font-semibold text-gray-900">{post.reach.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
