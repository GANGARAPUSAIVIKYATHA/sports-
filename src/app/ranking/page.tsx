"use client";

import { useState, useEffect } from "react";
import { Trophy, Medal, Star } from "lucide-react";

export default function RankingPage() {
  const [rankedPlayers, setRankedPlayers] = useState<any[]>([]);

  useEffect(() => {
    const players = JSON.parse(localStorage.getItem("sh_players") || "[]");
    const sorted = players.sort((a: any, b: any) => b.score - a.score);
    setRankedPlayers(sorted);
  }, []);

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 uppercase tracking-wider flex items-center justify-center gap-4">
            <Trophy className="w-12 h-12 text-gold-500" />
            Global <span className="text-gold-500">Leaderboard</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The best of the best across all sports. Climb the ranks to prove your dominance.
          </p>
        </div>

        {rankedPlayers.length === 0 ? (
          <div className="text-center text-gray-500 bg-black-800 p-10 rounded-xl border border-white/10">
            No rankings available yet.
          </div>
        ) : (
          <>
            {/* Top 3 Podium */}
            <div className="flex flex-col md:flex-row justify-center items-end gap-4 md:gap-8 mb-16 px-4 hidden md:flex">
              {/* Rank 2 */}
              {rankedPlayers[1] && (
                <div className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <div className="w-20 h-20 bg-gradient-to-tr from-gray-500 to-gray-300 rounded-full flex items-center justify-center mb-4 p-1 shadow-[0_0_20px_rgba(156,163,175,0.4)]">
                    <div className="w-full h-full bg-black-900 rounded-full flex items-center justify-center text-xl font-bold text-gray-300">
                      {rankedPlayers[1].name.charAt(0)}
                    </div>
                  </div>
                  <div className="bg-black-800 border border-t-4 border-gray-400/30 border-t-gray-400 w-40 p-6 flex flex-col items-center justify-center rounded-t-lg h-40">
                    <Medal className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-white font-bold text-lg text-center truncate w-full">{rankedPlayers[1].name}</span>
                    <span className="text-gray-400 text-sm">{rankedPlayers[1].sport}</span>
                    <span className="text-gold-500 font-black mt-2 text-xl">{rankedPlayers[1].score}</span>
                  </div>
                </div>
              )}

              {/* Rank 1 */}
              {rankedPlayers[0] && (
                <div className="flex flex-col items-center z-10 animate-fade-in-up">
                  <div className="relative">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
                      <Star className="w-8 h-8 text-gold-500 fill-gold-500" />
                    </div>
                    <div className="w-28 h-28 bg-gradient-to-tr from-gold-600 to-gold-400 rounded-full flex items-center justify-center mb-4 p-1 shadow-[0_0_30px_rgba(234,179,8,0.5)]">
                      <div className="w-full h-full bg-black-900 rounded-full flex items-center justify-center text-3xl font-bold text-gold-500">
                        {rankedPlayers[0].name.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <div className="bg-black-800 border border-t-4 border-gold-500/30 border-t-gold-500 w-48 p-6 flex flex-col items-center justify-center rounded-t-lg h-52">
                    <Trophy className="w-10 h-10 text-gold-500 mb-2" />
                    <span className="text-white font-bold text-xl text-center truncate w-full">{rankedPlayers[0].name}</span>
                    <span className="text-gray-400 text-sm">{rankedPlayers[0].sport}</span>
                    <span className="text-gold-500 font-black mt-2 text-3xl">{rankedPlayers[0].score}</span>
                  </div>
                </div>
              )}

              {/* Rank 3 */}
              {rankedPlayers[2] && (
                <div className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <div className="w-20 h-20 bg-gradient-to-tr from-amber-700 to-amber-500 rounded-full flex items-center justify-center mb-4 p-1 shadow-[0_0_20px_rgba(180,83,9,0.4)]">
                    <div className="w-full h-full bg-black-900 rounded-full flex items-center justify-center text-xl font-bold text-amber-600">
                      {rankedPlayers[2].name.charAt(0)}
                    </div>
                  </div>
                  <div className="bg-black-800 border border-t-4 border-amber-700/30 border-t-amber-600 w-40 p-6 flex flex-col items-center justify-center rounded-t-lg h-36">
                    <Medal className="w-8 h-8 text-amber-600 mb-2" />
                    <span className="text-white font-bold text-lg text-center truncate w-full">{rankedPlayers[2].name}</span>
                    <span className="text-gray-400 text-sm">{rankedPlayers[2].sport}</span>
                    <span className="text-gold-500 font-black mt-2 text-xl">{rankedPlayers[2].score}</span>
                  </div>
                </div>
              )}
            </div>

            {/* List View for all ranks */}
            <div className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left">
                <thead className="bg-black-900 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-gray-400 font-medium">Rank</th>
                    <th className="px-6 py-4 text-gray-400 font-medium">Player</th>
                    <th className="px-6 py-4 text-gray-400 font-medium hidden md:table-cell">Sport</th>
                    <th className="px-6 py-4 text-gray-400 font-medium hidden md:table-cell">Location</th>
                    <th className="px-6 py-4 text-gray-400 font-medium text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rankedPlayers.map((player, index) => (
                    <tr key={player.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold
                          ${index === 0 ? "bg-gold-500 text-black-900" : 
                            index === 1 ? "bg-gray-400 text-black-900" : 
                            index === 2 ? "bg-amber-600 text-black-900" : 
                            "bg-black-900 text-gray-400 border border-white/10"}`}
                        >
                          {index + 1}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-black-900 border border-white/10 rounded-full flex items-center justify-center font-bold text-white group-hover:border-gold-500/50 transition-colors">
                            {player.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-white">{player.name}</div>
                            <div className="text-gray-500 text-xs md:hidden">{player.sport}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400 hidden md:table-cell">{player.sport}</td>
                      <td className="px-6 py-4 text-gray-400 hidden md:table-cell">{player.location || "N/A"}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-xl font-black text-gold-500">{player.score}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
