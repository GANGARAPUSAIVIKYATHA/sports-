"use client";

import { useState, useEffect } from "react";
import { Users, CheckCircle, XCircle, ClipboardList, Shield } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("approvals");
  const [coaches, setCoaches] = useState<any[]>([]);

  useEffect(() => {
    // Ensure we are mounted and fetch coaches
    const storedCoaches = JSON.parse(localStorage.getItem("sh_coaches") || "[]");
    setCoaches(storedCoaches);
  }, []);

  const syncToDB = (updatedArray: any[]) => {
    setCoaches(updatedArray);
    localStorage.setItem("sh_coaches", JSON.stringify(updatedArray));
  };

  const handleApprove = (id: number) => {
    const updated = coaches.map(c => c.id === id ? { ...c, status: "approved" } : c);
    syncToDB(updated);
    alert("Coach Approved!");
  };

  const handleReject = (id: number) => {
    const updated = coaches.filter(c => c.id !== id);
    syncToDB(updated);
  };

  return (
    <div className="min-h-screen bg-black-900 pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
          System <span className="text-gold-500">Admin</span>
        </h1>
        <p className="text-gray-400 mb-8 inline-flex items-center gap-2">
          <Shield className="w-5 h-5 text-gray-400" /> Administrative Head Access Level
        </p>

        {/* Tab Navigation */}
        <div className="flex bg-black-800 p-1 rounded-xl mb-8 border border-white/10 overflow-x-auto">
          <button 
            onClick={() => setActiveTab("approvals")}
            className={`flex-1 min-w-[150px] py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "approvals" ? "bg-white/10 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
          >
            <ClipboardList className="w-4 h-4" /> Coach Approvals
          </button>
          <button 
            onClick={() => setActiveTab("coaches")}
            className={`flex-1 min-w-[150px] py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${activeTab === "coaches" ? "bg-white/10 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
          >
            <Users className="w-4 h-4" /> Active Coach Network
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Pending Approvals Tab */}
          {activeTab === "approvals" && (
            <div className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">Pending Coach Verifications</h2>
                <p className="text-sm text-gray-400 mt-1">Review and approve applications from coaches wanting to construct a team on the network.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-black-900/50">
                    <tr>
                      <th className="px-6 py-4 text-gray-400 font-medium">Coach Details</th>
                      <th className="px-6 py-4 text-gray-400 font-medium">Sport & Area</th>
                      <th className="px-6 py-4 text-gray-400 font-medium hidden md:table-cell">Professional Experience</th>
                      <th className="px-6 py-4 text-gray-400 font-medium text-right">Verification Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {coaches.filter(c => c.status === "pending").length === 0 ? (
                      <tr><td colSpan={4} className="text-center py-8 text-gray-500">No pending coach registrations.</td></tr>
                    ) : coaches.filter(c => c.status === "pending").map((coach) => (
                      <tr key={coach.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-white">{coach.name}</div>
                          <div className="text-gray-500 text-xs">{coach.email}</div>
                        </td>
                        <td className="px-6 py-4">
                           <span className="text-gold-500 font-medium">{coach.sport}</span>
                           <div className="text-gray-400 text-xs">{coach.location}</div>
                        </td>
                        <td className="px-6 py-4 text-gray-300 text-sm hidden md:table-cell w-1/3">
                          {coach.experience}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleApprove(coach.id)} className="bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-black-900 p-2 rounded-lg transition-colors" title="Approve">
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button onClick={() => handleReject(coach.id)} className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white p-2 rounded-lg transition-colors" title="Reject">
                              <XCircle className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Active Framework Tab */}
          {activeTab === "coaches" && (
            <div className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden">
               <div className="p-6 border-b border-white/10">
                <h2 className="text-xl font-bold text-white">Active Global Coaches</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-black-900/50">
                    <tr>
                      <th className="px-6 py-4 text-gray-400 font-medium">Verified Authority</th>
                      <th className="px-6 py-4 text-gray-400 font-medium">Domain</th>
                      <th className="px-6 py-4 text-gray-400 font-medium">Network Status</th>
                      <th className="px-6 py-4 text-gray-400 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {coaches.filter(c => c.status === "approved").length === 0 ? (
                       <tr><td colSpan={4} className="text-center py-8 text-gray-500">No active coaches exist yet in the global network.</td></tr>
                    ) : coaches.filter(c => c.status === "approved").map((coach) => (
                      <tr key={coach.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-white">{coach.name}</div>
                          <div className="text-gray-500 text-xs">{coach.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gold-500 font-medium block">{coach.sport}</span>
                          <span className="text-gray-400 text-xs">{coach.location}</span>
                        </td>
                        <td className="px-6 py-4">
                           <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded font-bold uppercase tracking-wider">Approved Head</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => handleReject(coach.id)} className="text-red-500 hover:text-red-400 text-sm font-bold">Revoke</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
