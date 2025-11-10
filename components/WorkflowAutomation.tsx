"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Play, Pause, Plus, Trash2, Settings, Zap } from "lucide-react";

interface Workflow {
  id: string;
  name: string;
  description: string;
  trigger: string;
  actions: string[];
  status: "active" | "paused";
  lastRun?: string;
  runsCount: number;
}

export default function WorkflowAutomation() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("workflows");
    if (saved) {
      setWorkflows(JSON.parse(saved));
    } else {
      // Demo workflows
      const demoWorkflows: Workflow[] = [
        {
          id: "1",
          name: "Daily Health Tips",
          description: "Automatically generate and post health tips every day",
          trigger: "Daily at 9:00 AM",
          actions: ["Generate content", "Add hashtags", "Post to Instagram & Facebook"],
          status: "active",
          lastRun: "2 hours ago",
          runsCount: 45,
        },
        {
          id: "2",
          name: "Engagement Responder",
          description: "Auto-respond to common questions and comments",
          trigger: "New comment received",
          actions: ["Analyze comment", "Generate response", "Reply to user"],
          status: "active",
          lastRun: "15 minutes ago",
          runsCount: 128,
        },
        {
          id: "3",
          name: "Weekly Report",
          description: "Generate and send weekly analytics report",
          trigger: "Every Monday at 8:00 AM",
          actions: ["Collect analytics", "Generate report", "Send email"],
          status: "active",
          lastRun: "3 days ago",
          runsCount: 12,
        },
      ];
      setWorkflows(demoWorkflows);
      localStorage.setItem("workflows", JSON.stringify(demoWorkflows));
    }
  }, []);

  const toggleWorkflow = (id: string) => {
    const updated = workflows.map((w) =>
      w.id === id
        ? { ...w, status: w.status === "active" ? "paused" as const : "active" as const }
        : w
    );
    setWorkflows(updated);
    localStorage.setItem("workflows", JSON.stringify(updated));
  };

  const deleteWorkflow = (id: string) => {
    const updated = workflows.filter((w) => w.id !== id);
    setWorkflows(updated);
    localStorage.setItem("workflows", JSON.stringify(updated));
  };

  const addWorkflow = () => {
    const newWorkflow: Workflow = {
      id: Date.now().toString(),
      name: "New Workflow",
      description: "Custom automation workflow",
      trigger: "Manual",
      actions: ["Action 1", "Action 2"],
      status: "paused",
      runsCount: 0,
    };
    const updated = [...workflows, newWorkflow];
    setWorkflows(updated);
    localStorage.setItem("workflows", JSON.stringify(updated));
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <RefreshCw className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Workflow Automation</h2>
              <p className="text-sm text-gray-600">Automate your social media tasks</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Create Workflow</span>
          </button>
        </div>

        {/* Workflow Templates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <Zap className="h-8 w-8 text-blue-600 mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Auto-Post</h3>
            <p className="text-sm text-gray-600">Schedule and publish content automatically</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <Zap className="h-8 w-8 text-purple-600 mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Smart Replies</h3>
            <p className="text-sm text-gray-600">Respond to comments automatically</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <Zap className="h-8 w-8 text-green-600 mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Analytics</h3>
            <p className="text-sm text-gray-600">Track and report performance metrics</p>
          </div>
        </div>

        {/* Active Workflows */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Active Workflows</h3>
          {workflows.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <RefreshCw className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No workflows created yet</p>
              <p className="text-sm text-gray-500">Create your first automation workflow</p>
            </div>
          ) : (
            workflows.map((workflow) => (
              <div
                key={workflow.id}
                className={`bg-gray-50 rounded-lg p-5 border-2 transition-all ${
                  workflow.status === "active"
                    ? "border-green-200 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{workflow.name}</h4>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          workflow.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {workflow.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{workflow.description}</p>

                    {/* Trigger */}
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">Trigger</p>
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium text-gray-700">{workflow.trigger}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">Actions</p>
                      <div className="flex flex-wrap gap-2">
                        {workflow.actions.map((action, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                          >
                            {idx + 1}. {action}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Runs: {workflow.runsCount}</span>
                      {workflow.lastRun && <span>Last run: {workflow.lastRun}</span>}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => toggleWorkflow(workflow.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        workflow.status === "active"
                          ? "text-orange-600 hover:bg-orange-50"
                          : "text-green-600 hover:bg-green-50"
                      }`}
                      title={workflow.status === "active" ? "Pause" : "Start"}
                    >
                      {workflow.status === "active" ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5" />
                      )}
                    </button>
                    <button
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Settings"
                    >
                      <Settings className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => deleteWorkflow(workflow.id)}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Workflow Builder Info */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-sm border border-blue-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">How Automation Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="h-8 w-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-semibold text-gray-900">Set Trigger</h4>
            </div>
            <p className="text-sm text-gray-600">
              Define when the workflow should start (time-based, event-based, or manual)
            </p>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="h-8 w-8 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-semibold text-gray-900">Add Actions</h4>
            </div>
            <p className="text-sm text-gray-600">
              Choose what actions to perform (generate, post, analyze, respond)
            </p>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="h-8 w-8 bg-green-600 text-white rounded-lg flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="font-semibold text-gray-900">Activate</h4>
            </div>
            <p className="text-sm text-gray-600">
              Enable the workflow and let AI handle everything automatically
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
