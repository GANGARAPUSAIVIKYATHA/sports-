"use client";

import { useState, useEffect } from "react";
import { Newspaper, ChevronRight, PenTool } from "lucide-react";
import Link from "next/link";

export default function NewsPage() {
  const [news, setNews] = useState<any[]>([]);
  const [role, setRole] = useState("");

  const [adding, setAdding] = useState(false);
  const [article, setArticle] = useState({ title: "", category: "", content: "" });

  useEffect(() => {
    setRole(localStorage.getItem("userRole") || "");
    const locals = JSON.parse(localStorage.getItem("sh_news") || "[]");
    setNews(locals);
  }, []);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const locals = JSON.parse(localStorage.getItem("sh_news") || "[]");
    const created = { id: Date.now(), ...article, date: new Date().toLocaleDateString() };
    const updated = [created, ...locals];
    localStorage.setItem("sh_news", JSON.stringify(updated));
    setNews(updated);
    setArticle({ title: "", category: "", content: "" });
    setAdding(false);
  };

  return (
    <div className="min-h-screen bg-black-900 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 uppercase tracking-tight">
              Sports <span className="text-gold-500">News</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Stay updated with local sports achievements, highlights, and major community announcements.
            </p>
          </div>
          {role === "admin" && (
             <button onClick={() => setAdding(!adding)} className="bg-gold-500 hover:bg-gold-400 text-black-900 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap outline-none">
               <PenTool className="w-5 h-5"/> Write Article
             </button>
          )}
        </div>

        {adding && role === "admin" && (
           <form onSubmit={handlePost} className="bg-black-800 border border-white/10 p-6 rounded-2xl mb-8 flex flex-col gap-4 animate-fade-in-up">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-1">Headline</label>
                  <input required type="text" value={article.title} onChange={e => setArticle({...article, title: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3 rounded text-white outline-none focus:border-gold-500" />
                </div>
                <div className="w-1/3">
                  <label className="block text-sm text-gray-400 mb-1">Category</label>
                  <input required type="text" value={article.category} onChange={e => setArticle({...article, category: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3 rounded text-white outline-none focus:border-gold-500" placeholder="e.g. Cricket" />
                </div>
              </div>
              <div>
                 <label className="block text-sm text-gray-400 mb-1">Content Snippet</label>
                 <textarea required rows={3} value={article.content} onChange={e => setArticle({...article, content: e.target.value})} className="w-full bg-black-900 border border-white/10 p-3 rounded text-white outline-none focus:border-gold-500" />
              </div>
              <div className="flex gap-3 mt-2">
                <button type="submit" className="bg-green-500 text-black px-8 py-2.5 rounded font-bold hover:bg-green-400">Publish Article</button>
                <button type="button" onClick={() => setAdding(false)} className="text-gray-500 hover:text-white px-4">Cancel</button>
              </div>
           </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.length === 0 ? (
            <div className="col-span-full py-20 text-center text-gray-500 bg-black-800 rounded-xl border border-white/10 flex flex-col items-center">
               <Newspaper className="w-16 h-16 text-gray-600 mb-4" />
               <p>No news articles published yet.</p>
               <p className="text-sm">Admin can post local achievements here!</p>
             </div>
          ) : news.map((item) => (
            <div key={item.id} className="bg-black-800 border border-white/10 rounded-2xl overflow-hidden group hover:border-gold-500/50 transition-all duration-300 flex flex-col">
              <div className="h-48 bg-gradient-to-br from-black-900 to-black-700 relative flex items-center justify-center overflow-hidden">
                <Newspaper className="w-24 h-24 text-white/5 absolute -right-4 -bottom-4" />
                <span className="absolute top-4 left-4 bg-gold-500 text-black-900 font-bold text-xs px-3 py-1 rounded-sm uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-gray-500 text-sm mb-3 flex items-center gap-2">
                  <span>{item.date}</span>
                  <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                  <span className="text-gold-500">Admin</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {item.content}
                </p>
                
                <div className="mt-auto pt-4 border-t border-white/10">
                  <Link href="#" className="text-gold-500 font-medium text-sm flex items-center gap-1 hover:text-gold-400 group-hover:gap-2 transition-all">
                    Read Full Story <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
