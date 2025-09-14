import React, { useState } from "react";
import {
  Search,
  BookOpenCheck,
  Gavel,
  Landmark,
  FileText,
  Bell,
  Languages,
  FileDigit,
  MessageCircle,
} from "lucide-react";

function LegalSearchTab() {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const simulatedResults = [
    {
      title: "K. T. Plantation Pvt Ltd vs State of Karnataka (2011)",
      summary: "A landmark judgement on environmental law and forest conservation in Karnataka.",
      citation: "AIR 2011 SC 101",
    },
    {
      title: "Kesavananda Bharati vs State of Kerala (1973)",
      summary: "Fundamental rights and the basic structure doctrine of the Constitution of India.",
      citation: "AIR 1973 SC 1461",
    },
    {
      title: "Maneka Gandhi vs Union of India (1978)",
      summary: "Expanded the scope of the right to life and personal liberty under Article 21.",
      citation: "AIR 1978 SC 597",
    },
  ];

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    const newMessages = [...chatMessages, { sender: "user", text: chatInput }];
    const aiReply = (
      <>
        <p>Searching for: <em>"{chatInput}"</em>. Here are some relevant cases:</p>
        <ul className="list-disc pl-5 mt-2">
          {simulatedResults.map((res, i) => (
            <li key={i} className="mb-2">
              <strong>{res.title}</strong><br />
              <em>{res.citation}</em><br />
              {res.summary}
            </li>
          ))}
        </ul>
      </>
    );
    setChatMessages([...newMessages, { sender: "ai", text: aiReply }]);
    setChatInput("");
  };

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">Legal Search (AI Chat)</h3>
      <div className="bg-white/10 p-4 rounded-lg max-w-3xl space-y-3 max-h-96 overflow-y-auto">
        {chatMessages.length === 0 && (
          <p className="text-gray-300 italic">Ask a legal question to begin.</p>
        )}
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={`text-sm p-2 rounded ${
              msg.sender === "user"
                ? "text-right text-blue-300"
                : "text-left text-green-300"
            }`}
          >
            {typeof msg.text === "string" ? msg.text : <div>{msg.text}</div>}
          </div>
        ))}
      </div>
      <div className="flex mt-4 max-w-3xl">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          className="flex-1 px-3 py-2 rounded-l-lg text-black"
          placeholder="Ask a legal question..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleChatSubmit();
            }
          }}
        />
        <button
          onClick={handleChatSubmit}
          className="bg-blue-600 px-4 py-2 rounded-r-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default function AxiaLegalDashboard() {
  const [activeTab, setActiveTab] = useState("courtroom");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [citationText, setCitationText] = useState("");
  const [citationVerified, setCitationVerified] = useState(null);
  const [trackQuery, setTrackQuery] = useState("");
  const [trackedLitigation, setTrackedLitigation] = useState(null);
  const [predictionText, setPredictionText] = useState("");
  const [predictionResult, setPredictionResult] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [language, setLanguage] = useState("English");
  const [role, setRole] = useState("Judge");
  const [digitizedText, setDigitizedText] = useState("");
  const [documentTags, setDocumentTags] = useState([]);
  const [metadata, setMetadata] = useState({});

  const dummyCases = [
    {
      id: 1,
      title: "K. T. Plantation Pvt Ltd vs State of Karnataka (2011)",
      summary: "A landmark judgement on environmental law and forest conservation in Karnataka.",
    },
    {
      id: 2,
      title: "Kesavananda Bharati vs State of Kerala (1973)",
      summary: "Fundamental rights and the basic structure doctrine of the Constitution of India.",
    },
    {
      id: 3,
      title: "Maneka Gandhi vs Union of India (1978)",
      summary: "Expanded the scope of the right to life and personal liberty under Article 21.",
    },
  ];

  const dummyLitigations = [
    {
      caseNumber: "234/2022",
      parties: "Ramesh Kumar vs State of Delhi",
      status: "Next hearing on 24 May 2025",
    },
    {
      caseNumber: "876/2021",
      parties: "Sunita Sharma vs ABC Corp.",
      status: "Judgment delivered on 12 Jan 2025",
    },
  ];

  const courtAlerts = [
    "Next hearing date for Civil Case 234/2022 - 24 May 2025",
    "Delhi High Court cause list updated",
    "New Supreme Court circular on digital filing",
  ];

  const tabs = [
    { id: "courtroom", label: "Courtroom", icon: Landmark },
    { id: "search", label: "Legal Search", icon: Search },
    { id: "caseLawSearch", label: "Case Law Search", icon: MessageCircle },
    { id: "digitization", label: "Case File Digitization", icon: FileDigit },
    { id: "citation", label: "Citation Check", icon: BookOpenCheck },
    { id: "tracker", label: "Litigation Tracker", icon: Gavel },
    { id: "predict", label: "Prediction", icon: Landmark },
    { id: "upload", label: "Document Review", icon: FileText },
    { id: "alerts", label: "Court Alerts", icon: Bell },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) return alert("Please enter a search query.");
    const filtered = dummyCases.filter((c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length === 0) alert("No results found.");
    setSearchResults(filtered);
  };

  const handleCitationVerify = () => {
    if (!citationText.trim()) return alert("Please enter citation text.");
    setCitationVerified(citationText.toLowerCase().includes("karnataka"));
  };

  const handleTrack = () => {
    if (!trackQuery.trim()) return alert("Please enter case number or party name.");
    const found = dummyLitigations.find(
      (lit) =>
        lit.caseNumber.toLowerCase() === trackQuery.toLowerCase() ||
        lit.parties.toLowerCase().includes(trackQuery.toLowerCase())
    );
    setTrackedLitigation(found || null);
  };

  const handlePredict = () => {
    if (!predictionText.trim()) return alert("Please enter case description.");
    const outcomes = [
      "High chance of plaintiff winning",
      "Likely to settle out of court",
      "Defendant favored due to lack of evidence",
    ];
    setPredictionResult(outcomes[Math.floor(Math.random() * outcomes.length)]);
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) setUploadedFileName(e.target.files[0].name);
  };

  const handleDigitization = () => {
    setDigitizedText("Extracted text from scanned legal document.");
    setDocumentTags(["Contract", "Civil", "Appeal"]);
    setMetadata({ author: "Unknown", pages: 3, created: "2021-06-12" });
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-red-900 via-blue-900 to-black text-white font-sans">
      {/* Sidebar */}
      <aside className="flex flex-col w-24 bg-gradient-to-b from-red-800 via-blue-800 to-black border-r border-white/20 p-4 items-center space-y-10 shadow-xl">
        <h1 className="text-xl font-extrabold tracking-tight text-center select-none">AxiaLegal</h1>
        <nav className="flex flex-col gap-8">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center text-xs cursor-pointer select-none transition-all duration-300 ${
                activeTab === id
                  ? "text-white bg-white/20 rounded-lg p-2"
                  : "text-white/60 hover:text-white hover:bg-white/10 rounded-lg p-2"
              }`}
              title={label}
            >
              <Icon className="w-6 h-6" />
              <span className="mt-1">{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold select-none">AxiaLegal</h2>
          <div className="flex items-center space-x-6">
            <select
              className="rounded-lg bg-black bg-opacity-30 border border-white/30 text-white px-3 py-2"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Judge</option>
              <option>Lawyer</option>
              <option>Paralegal</option>
              <option>Court Staff</option>
            </select>
            <button
              onClick={() => setLanguage(language === "English" ? "Hindi" : "English")}
              className="flex items-center space-x-2 rounded-lg border border-white/40 px-3 py-2 text-white hover:bg-white hover:text-indigo-900"
            >
              <Languages className="w-5 h-5" />
              <span className="font-semibold">{language}</span>
            </button>
          </div>
        </header>

        {/* Content per tab */}
        <section>
          {activeTab === "courtroom" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Courtroom Module</h3>
              <p>This is a placeholder for the Courtroom module content.</p>
            </div>
          )}

          {activeTab === "search" && <LegalSearchTab />}

          {activeTab === "caseLawSearch" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Case Law Search</h3>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter case title or keywords..."
                className="w-full max-w-3xl px-3 py-2 rounded text-black"
              />
              <button
                onClick={handleSearch}
                className="bg-blue-700 px-4 py-2 rounded mt-2"
              >
                Search
              </button>
              <ul className="mt-4 max-w-3xl space-y-3">
                {searchResults.map((c) => (
                  <li key={c.id} className="bg-white/20 p-3 rounded">
                    <strong>{c.title}</strong>
                    <p>{c.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "digitization" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Case File Digitization</h3>
              <button
                onClick={handleDigitization}
                className="bg-indigo-700 px-4 py-2 rounded mb-4"
              >
                Run OCR & Tagging
              </button>
              {digitizedText && (
                <div className="space-y-2">
                  <p><strong>Extracted Text:</strong> {digitizedText}</p>
                  <p><strong>Tags:</strong> {documentTags.join(", ")}</p>
                  <p><strong>Metadata:</strong> {Object.entries(metadata).map(([k,v]) => `${k}: ${v}`).join(", ")}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "citation" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Citation Check</h3>
              <textarea
                value={citationText}
                onChange={(e) => setCitationText(e.target.value)}
                placeholder="Paste legal citation text here..."
                rows={5}
                className="w-full max-w-3xl px-3 py-2 rounded text-black"
              />
              <button
                onClick={handleCitationVerify}
                className="bg-green-700 px-4 py-2 rounded mt-2"
              >
                Verify Citation
              </button>
              {citationVerified !== null && (
                <p className="mt-3">
                  Citation is{" "}
                  <strong>{citationVerified ? "Valid ✅" : "Invalid ❌"}</strong>
                </p>
              )}
            </div>
          )}

          {activeTab === "tracker" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Litigation Tracker</h3>
              <input
                type="text"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                placeholder="Enter case number or party name..."
                className="w-full max-w-3xl px-3 py-2 rounded text-black"
              />
              <button
                onClick={handleTrack}
                className="bg-yellow-700 px-4 py-2 rounded mt-2"
              >
                Track Case
              </button>
              {trackedLitigation && (
                <div className="mt-4 bg-white/20 p-4 rounded max-w-3xl">
                  <p><strong>Case Number:</strong> {trackedLitigation.caseNumber}</p>
                  <p><strong>Parties:</strong> {trackedLitigation.parties}</p>
                  <p><strong>Status:</strong> {trackedLitigation.status}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "predict" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Predictive Legal Analysis</h3>
              <textarea
                value={predictionText}
                onChange={(e) => setPredictionText(e.target.value)}
                placeholder="Enter case description..."
                rows={5}
                className="w-full max-w-3xl px-3 py-2 rounded text-black"
              />
              <button
                onClick={handlePredict}
                className="bg-purple-700 px-4 py-2 rounded mt-2"
              >
                Predict Outcome
              </button>
              {predictionResult && (
                <p className="mt-3 font-semibold text-lg">{predictionResult}</p>
              )}
            </div>
          )}

          {activeTab === "upload" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Legal Document Review</h3>
              <input
                type="file"
                onChange={handleFileChange}
                className="mb-3 text-black"
              />
              {uploadedFileName && (
                <p><strong>Uploaded File:</strong> {uploadedFileName}</p>
              )}
              <p>Document review features coming soon...</p>
            </div>
          )}

          {activeTab === "alerts" && (
            <div>
              <h3 className="text-2xl font-bold mb-4">Court Alerts</h3>
              <ul className="list-disc list-inside max-w-3xl space-y-2">
                {courtAlerts.map((alert, i) => (
                  <li key={i}>{alert}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}