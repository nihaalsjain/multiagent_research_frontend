export interface ResearchResponse {
  topic: string;
  research_plan: string;
  web_search: string;
  wiki_search: string;
  analysis: string;
  final_report: string;
}

const API_BASE = "/api";

export async function runResearch(topic: string): Promise<ResearchResponse> {
  const res = await fetch(`${API_BASE}/research`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Research request failed (${res.status}): ${text}`);
  }

  return res.json();
}
