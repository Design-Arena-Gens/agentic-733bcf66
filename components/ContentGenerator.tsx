"use client";

import { useState } from "react";
import { Sparkles, Copy, Download, RefreshCw, Loader2 } from "lucide-react";

export default function ContentGenerator() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);

  const generateContent = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    const content = `🌟 Bharat Life Care - Your Health, Our Priority 🌟

${prompt}

At Bharat Life Care, we believe in comprehensive healthcare solutions that put you first. Our state-of-the-art facilities and expert medical professionals are dedicated to providing you with the highest quality care.

💙 Compassionate Care
🏥 Modern Facilities
👨‍⚕️ Expert Team
🌈 Holistic Approach

Book your consultation today and experience healthcare that truly cares.

#BharatLifeCare #HealthcareExcellence`;

    const generatedHashtags = [
      "#BharatLifeCare",
      "#HealthcareIndia",
      "#WellnessJourney",
      "#HealthFirst",
      "#MedicalCare",
      "#PatientCare",
      "#HealthyLiving",
      "#HealthcareServices"
    ];

    setGeneratedContent(content);
    setHashtags(generatedHashtags);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    alert("Content copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Sparkles className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">AI Content Generator</h2>
            <p className="text-sm text-gray-600">Create engaging social media content instantly</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Prompt Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What would you like to post about?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., Promote our new cardiology department, Share health tips for winter, Announce free health checkup camp..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />
          </div>

          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Platform
            </label>
            <div className="grid grid-cols-4 gap-3">
              {["instagram", "facebook", "twitter", "linkedin"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPlatform(p)}
                  className={`py-2 px-4 rounded-lg font-medium text-sm capitalize transition-colors ${
                    platform === p
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Tone Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <div className="grid grid-cols-4 gap-3">
              {["professional", "friendly", "inspiring", "educational"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`py-2 px-4 rounded-lg font-medium text-sm capitalize transition-colors ${
                    tone === t
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateContent}
            disabled={loading || !prompt.trim()}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>Generate Content</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Content */}
      {generatedContent && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Generated Content</h3>
            <div className="flex space-x-2">
              <button
                onClick={copyToClipboard}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Copy to clipboard"
              >
                <Copy className="h-5 w-5" />
              </button>
              <button
                onClick={generateContent}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Regenerate"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-gray-800 whitespace-pre-wrap">{generatedContent}</p>
          </div>

          {/* Hashtags */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Suggested Hashtags</h4>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-6">
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Schedule Post
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
              Save as Draft
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
