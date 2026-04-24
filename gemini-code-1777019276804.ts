"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Video } from "lucide-react";

type Item = {
  id: string;
  title: string;
  platform: string;
  type: string;
  week: string;
  edited: boolean;
  sent: boolean;
  approved: boolean;
  datePosted: string;
};

export default function SocialTracker() {
  const [activeTab, setActiveTab] = useState<"schedule" | "tracker">("schedule");
  const [items, setItems] = useState<Item[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [fTitle, setFTitle] = useState("");
  const [fPlatform, setFPlatform] = useState("IG");
  const [fType, setFType] = useState("regular");
  const [fWeek, setFWeek] = useState("");

  // Fetch data on load
  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
        setLoading(false);
      });
  }, []);

  // Save data to server
  const saveItems = async (newItems: Item[]) => {
    setItems(newItems);
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItems),
    });
  };

  const addItem = () => {
    if (!fTitle.trim()) return;
    const newItem: Item = {
      id: Date.now().toString(),
      title: fTitle,
      platform: fPlatform,
      type: fType,
      week: fWeek,
      edited: false,
      sent: false,
      approved: false,
      datePosted: "",
    };
    saveItems([...items, newItem]);
    setFTitle("");
    setShowForm(false);
  };

  const updateItem = (id: string, field: keyof Item, value: any) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    saveItems(newItems);
  };

  const deleteItem = (id: string) => {
    saveItems(items.filter((item) => item.id !== id));
  };

  const stats = {
    total: items.length,
    edited: items.filter((i) => i.edited).length,
    sent: items.filter((i) => i.sent).length,
    approved: items.filter((i) => i.approved).length,
    posted: items.filter((i) => i.datePosted).length,
  };

  const PlatformBadge = ({ p }: { p: string }) => {
    const styles: Record<string, string> = {
      IG: "bg-pink-100 text-pink-800",
      FB: "bg-blue-100 text-blue-800",
      PIN: "bg-red-100 text-red-800",
      LI: "bg-sky-100 text-sky-800",
      TW: "bg-slate-100 text-slate-800",
      TT: "bg-teal-100 text-teal-800",
      Multi: "bg-gray-100 text-gray-800",
    };
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium mr-1 ${styles[p] || styles.Multi}`}>
        {p}
      </span>
    );
  };

  const TypeBadge = ({ t }: { t: string }) => {
    const styles: Record<string, string> = {
      series1: "bg-indigo-100 text-indigo-800",
      series2: "bg-amber-100 text-amber-800",
      regular: "bg-gray-100 text-gray-600 border border-gray-200",
      optional: "bg-gray-100 text-gray-600 border border-gray-200",
    };
    const labels: Record<string, string> = {
      series1: "Series 1",
      series2: "Series 2",
      regular: "Regular",
      optional: "Optional",
    };
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium ${styles[t] || styles.regular}`}>
        {labels[t] || t}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans text-slate-900">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Content Studio</h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("schedule")}
          className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "schedule" ? "border-slate-900 text-slate-900" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Schedule
        </button>
        <button
          onClick={() => setActiveTab("tracker")}
          className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "tracker" ? "border-slate-900 text-slate-900" : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Content Tracker
        </button>
      </div>

      {/* Schedule View */}
      {activeTab === "schedule" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {/* Monday */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Monday</div>
              <TypeBadge t="series1" />
              <div className="mt-3 mb-2 flex flex-wrap gap-1">
                <PlatformBadge p="IG" /><PlatformBadge p="FB" /><PlatformBadge p="LI" /><PlatformBadge p="TT" />
              </div>
              <p className="text-xs text-gray-500">Carousel · Reel · Cross-post</p>
            </div>
            
            {/* Tuesday */}
            <div className="border border-dashed border-gray-200 rounded-xl p-4 bg-gray-50 flex items-center justify-center text-center">
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tuesday</div>
                <p className="text-xs text-gray-400">No post</p>
              </div>
            </div>

            {/* Wednesday */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Wednesday</div>
              <TypeBadge t="regular" />
              <div className="mt-3 mb-2 flex flex-wrap gap-1">
                <PlatformBadge p="IG" /><PlatformBadge p="PIN" /><PlatformBadge p="TW" /><PlatformBadge p="TT" />
              </div>
              <p className="text-xs text-gray-500">Project spotlight · Tip</p>
            </div>

            {/* Thursday */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Thursday</div>
              <TypeBadge t="series2" />
              <div className="mt-3 mb-2 flex flex-wrap gap-1">
                <PlatformBadge p="IG" /><PlatformBadge p="FB" /><PlatformBadge p="LI" />
              </div>
              <p className="text-xs text-gray-500">Carousel · Article</p>
            </div>

            {/* Friday */}
            <div className="border border-gray-200 rounded-xl p-4 bg-slate-50 flex flex-col items-center justify-center text-center shadow-sm">
              <Video className="w-6 h-6 text-slate-400 mb-2" />
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Friday</div>
              <p className="text-xs text-slate-500">Shoot day<br/>Bulk capture</p>
            </div>

            {/* Saturday */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Saturday</div>
              <TypeBadge t="optional" />
              <div className="mt-3 mb-2 flex flex-wrap gap-1">
                <PlatformBadge p="IG" /><PlatformBadge p="PIN" />
              </div>
              <p className="text-xs text-gray-500">Stories · Lifestyle pin</p>
            </div>

            {/* Sunday */}
            <div className="border border-dashed border-gray-200 rounded-xl p-4 bg-gray-50 flex items-center justify-center text-center">
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Sunday</div>
                <p className="text-xs text-gray-400">No post</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tracker View */}
      {activeTab === "tracker" && (
        <div>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              { label: "Total", val: stats.total },
              { label: "Edited", val: stats.edited },
              { label: "Sent", val: stats.sent },
              { label: "Approved", val: stats.approved },
              { label: "Posted", val: stats.posted },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-slate-800">{stat.val}</span>
                <span className="text-xs uppercase tracking-wider text-slate-500 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800 transition-colors mb-6"
          >
            <Plus className="w-4 h-4" /> Add Content Item
          </button>

          {/* Add Form */}
          {showForm && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Content Title</label>
                  <input type="text" value={fTitle} onChange={(e) => setFTitle(e.target.value)} className="w-full border-gray-300 rounded-md text-sm p-2 border" placeholder="e.g. Marble kitchen tips" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Platform</label>
                  <select value={fPlatform} onChange={(e) => setFPlatform(e.target.value)} className="w-full border-gray-300 rounded-md text-sm p-2 border bg-white">
                    <option value="IG">Instagram</option>
                    <option value="FB">Facebook</option>
                    <option value="PIN">Pinterest</option>
                    <option value="LI">LinkedIn</option>
                    <option value="TW">Twitter / X</option>
                    <option value="TT">TikTok</option>
                    <option value="Multi">Multi-platform</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Type</label>
                  <select value={fType} onChange={(e) => setFType(e.target.value)} className="w-full border-gray-300 rounded-md text-sm p-2 border bg-white">
                    <option value="series1">Series 1 (Info)</option>
                    <option value="series2">Series 2</option>
                    <option value="regular">Regular</option>
                    <option value="optional">Optional / 4th post</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-end gap-4">
                <div className="w-full md:w-auto">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Week of</label>
                  <input type="date" value={fWeek} onChange={(e) => setFWeek(e.target.value)} className="w-full md:w-48 border-gray-300 rounded-md text-sm p-2 border" />
                </div>
                <div className="flex gap-2">
                  <button onClick={addItem} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">Save Item</button>
                  <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-white border border-gray-300 text-slate-600 rounded-md text-sm hover:bg-gray-50">Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Platform</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Edited</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Sent</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Approved</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date Posted</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500">Loading team data...</td></tr>
                ) : items.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500">No content items yet. Add your first above.</td></tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${!item.approved ? 'opacity-70' : ''}`}>
                      <td className={`px-4 py-3 text-sm ${item.approved ? 'font-medium text-slate-900' : 'text-slate-600'}`}>{item.title}</td>
                      <td className="px-4 py-3 whitespace-nowrap"><PlatformBadge p={item.platform} /></td>
                      <td className="px-4 py-3 whitespace-nowrap"><TypeBadge t={item.type} /></td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <input type="checkbox" checked={item.edited} onChange={(e) => updateItem(item.id, "edited", e.target.checked)} className="w-4 h-4 text-slate-900 rounded focus:ring-slate-900 cursor-pointer" />
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <input type="checkbox" checked={item.sent} onChange={(e) => updateItem(item.id, "sent", e.target.checked)} className="w-4 h-4 text-slate-900 rounded focus:ring-slate-900 cursor-pointer" />
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        <input type="checkbox" checked={item.approved} onChange={(e) => updateItem(item.id, "approved", e.target.checked)} className="w-4 h-4 text-slate-900 rounded focus:ring-slate-900 cursor-pointer" />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <input type="date" value={item.datePosted} onChange={(e) => updateItem(item.id, "datePosted", e.target.value)} disabled={!item.approved} className="border border-gray-300 rounded p-1 text-sm bg-transparent disabled:opacity-50" />
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button onClick={() => deleteItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}