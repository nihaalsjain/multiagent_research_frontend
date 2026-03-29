"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { runResearch, type ResearchResponse } from "@/lib/api";

const TABS = [
  { key: "final_report", label: "Final Report" },
  { key: "research_plan", label: "Research Plan" },
  { key: "web_search", label: "Web Search" },
  { key: "wiki_search", label: "Wiki Search" },
  { key: "analysis", label: "Analysis" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState<ResearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("final_report");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = topic.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await runResearch(trimmed);
      setResult(data);
      setActiveTab("final_report");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-2">
        Multi-Agent Research
      </h1>
      <p className="text-center text-gray-500 mb-8">
        Enter a topic and let AI agents research, analyze, and generate a report
        for you.
      </p>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. EV market comparison between India and USA"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !topic.trim()}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Researching..." : "Research"}
        </button>
      </form>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-16">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-r-transparent mb-4" />
          <p className="text-gray-500">
            Agents are working on your research. This may take a minute...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <div>
          <h2 className="text-lg font-semibold mb-3">
            Results for: <span className="text-blue-600">{result.topic}</span>
          </h2>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 prose prose-sm max-w-none">
            <ReactMarkdown>{result[activeTab]}</ReactMarkdown>
          </div>
        </div>
      )}
    </main>
  );
}
