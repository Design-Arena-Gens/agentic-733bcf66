"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  Pause,
  RefreshCw
} from "lucide-react";
import ContentGenerator from "@/components/ContentGenerator";
import ScheduleManager from "@/components/ScheduleManager";
import Analytics from "@/components/Analytics";
import WorkflowAutomation from "@/components/WorkflowAutomation";

type Tab = "dashboard" | "generate" | "schedule" | "analytics" | "automation";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<any[]>([]);

  useEffect(() => {
    // Load initial data
    const savedWorkflows = localStorage.getItem("workflows");
    const savedPosts = localStorage.getItem("scheduledPosts");

    if (savedWorkflows) {
      setWorkflows(JSON.parse(savedWorkflows));
    }

    if (savedPosts) {
      setScheduledPosts(JSON.parse(savedPosts));
    }
  }, []);

  const stats = [
    {
      icon: MessageSquare,
      label: "Posts This Month",
      value: scheduledPosts.length,
      change: "+12%",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: Users,
      label: "Total Engagement",
      value: "24.5K",
      change: "+18%",
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      icon: TrendingUp,
      label: "Reach Growth",
      value: "+32%",
      change: "+5%",
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      icon: BarChart3,
      label: "Active Workflows",
      value: workflows.filter(w => w.status === "active").length,
      change: "Running",
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
  ];

  const recentActivity = [
    { action: "Content generated", time: "2 minutes ago", status: "success" },
    { action: "Post scheduled for Instagram", time: "15 minutes ago", status: "success" },
    { action: "Engagement report generated", time: "1 hour ago", status: "success" },
    { action: "Workflow automation started", time: "2 hours ago", status: "active" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Bharat Life Care</h1>
                <p className="text-sm text-gray-600">Social Media Manager AI</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 bg-green-50 px-3 py-1.5 rounded-lg">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-700">AI Active</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "generate", label: "Generate Content", icon: Sparkles },
              { id: "schedule", label: "Schedule Posts", icon: Calendar },
              { id: "analytics", label: "Analytics", icon: TrendingUp },
              { id: "automation", label: "Automation", icon: RefreshCw },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                      {stat.change}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-center space-x-3">
                      {activity.status === "success" ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <Clock className="h-5 w-5 text-orange-500" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      activity.status === "success"
                        ? "bg-green-50 text-green-700"
                        : "bg-orange-50 text-orange-700"
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => setActiveTab("generate")}
                className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
              >
                <Sparkles className="h-8 w-8 mb-3" />
                <h3 className="font-semibold text-lg mb-1">Generate Content</h3>
                <p className="text-sm text-blue-100">Create AI-powered social posts</p>
              </button>

              <button
                onClick={() => setActiveTab("schedule")}
                className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-xl p-6 hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg hover:shadow-xl"
              >
                <Calendar className="h-8 w-8 mb-3" />
                <h3 className="font-semibold text-lg mb-1">Schedule Posts</h3>
                <p className="text-sm text-purple-100">Plan your content calendar</p>
              </button>

              <button
                onClick={() => setActiveTab("automation")}
                className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-6 hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
              >
                <RefreshCw className="h-8 w-8 mb-3" />
                <h3 className="font-semibold text-lg mb-1">Automation</h3>
                <p className="text-sm text-green-100">Set up automated workflows</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === "generate" && <ContentGenerator />}
        {activeTab === "schedule" && <ScheduleManager />}
        {activeTab === "analytics" && <Analytics />}
        {activeTab === "automation" && <WorkflowAutomation />}
      </main>
    </div>
  );
}
