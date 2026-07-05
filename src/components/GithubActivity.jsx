import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, ExternalLink, Loader2 } from 'lucide-react';

const GithubActivity = ({ username = "risheekeshsingh" }) => {
  const [data, setData] = useState({
    repos: 0,
    contributions: 0,
    topLanguage: '...',
    repoList: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch User Data (Total Repositories)
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error('User not found');
        const userData = await userRes.json();

        // 2. Fetch Repositories Data (Top Language)
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`);
        if (!reposRes.ok) throw new Error('Repos not found');
        const reposData = await reposRes.json();

        const languages = {};
        let topLang = 'None';
        let maxCount = 0;
        const repoList = [];

        reposData.forEach(repo => {
          repoList.push({ name: repo.name, url: repo.html_url });
          if (repo.language) {
            languages[repo.language] = (languages[repo.language] || 0) + 1;
            if (languages[repo.language] > maxCount) {
              maxCount = languages[repo.language];
              topLang = repo.language;
            }
          }
        });

        // 3. Fetch Contributions
        // Using GraphQL requires a token. If not provided, we fall back to a public proxy or fallback number.
        let totalContributions = 0;
        const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN;

        if (GITHUB_TOKEN) {
          const query = `
            query {
              user(login: "${username}") {
                contributionsCollection {
                  contributionCalendar {
                    totalContributions
                  }
                }
              }
            }
          `;
          try {
            const graphRes = await fetch('https://api.github.com/graphql', {
              method: 'POST',
              headers: { 
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                "Content-Type": "application/json"
               },
              body: JSON.stringify({ query })
            });
            const graphData = await graphRes.json();
            totalContributions = graphData?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions || 254;
          } catch (e) {
            console.error("GraphQL Fetch Error:", e);
            totalContributions = 254; // Fallback
          }
        } else {
          // If no token is configured, use a fallback static number since scraping is blocked by CORS.
          totalContributions = 254;
        }

        setData({
          repos: userData.public_repos,
          contributions: totalContributions,
          topLanguage: topLang,
          repoList: repoList
        });
      } catch (err) {
        console.error("GitHub API Rate Limited or Error:", err);
        // Fallback to static data to prevent UI from breaking
        setData({
          repos: 14,
          contributions: 342,
          topLanguage: 'JavaScript',
          repoList: [
            { name: "DSU-CGPA-Predictor", url: "https://github.com/risheekeshsingh/DSU-CGPA-Predictor" },
            { name: "tax--optimization", url: "https://github.com/risheekeshsingh/tax--optimization" },
            { name: "Smart-EnergyCalculator", url: "https://github.com/risheekeshsingh/Smart-EnergyCalculator" },
            { name: "student-scholarship", url: "https://github.com/risheekeshsingh/student-scholarship" },
            { name: "Smart-Energy-Calculator", url: "https://github.com/risheekeshsingh/Smart-Energy-Calculator" },
            { name: "portfolio", url: "https://github.com/risheekeshsingh/portfolio" },
            { name: "HEALTH-BOT", url: "https://github.com/risheekeshsingh/HEALTH-BOT" },
            { name: "ArogyaCheck", url: "https://github.com/risheekeshsingh/ArogyaCheck" },
            { name: "Jombi-Shooter", url: "https://github.com/risheekeshsingh/Jombi-Shooter" },
            { name: "dsuwebpage", url: "https://github.com/risheekeshsingh/dsuwebpage" }
          ]
        });
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    // Fetch immediately on mount
    fetchGithubData();

    // Set up auto-update polling (every 5 minutes = 300,000 ms)
    // This allows the dashboard to update when new repositories or changes occur while the page is open
    const intervalId = setInterval(fetchGithubData, 300000);

    // Cleanup interval on unmount
    return () => clearInterval(intervalId);
  }, [username]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl relative overflow-hidden transition-all duration-300"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <GitBranch size={120} />
      </div>
      
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <GitBranch size={24} className="text-blue-400" /> GitHub Activity
        </h3>
        <a 
          href={`https://github.com/${username}`} 
          target="_blank" 
          rel="noreferrer" 
          className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors z-10 relative"
          aria-label="View GitHub Profile"
        >
          <ExternalLink size={18} />
        </a>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 relative z-10">
        {/* Loading State */}
        {loading ? (
          <div className="col-span-3 flex justify-center py-6">
            <Loader2 className="animate-spin text-blue-400" size={32} />
          </div>
        ) : error ? (
          <div className="col-span-3 text-center text-red-400 py-4">
            {error}
          </div>
        ) : (
          <>
            <div className="text-center group">
              <p className="text-blue-300 text-[10px] sm:text-xs uppercase tracking-wider mb-1 group-hover:text-blue-200 transition-colors">Total Repos</p>
              <motion.p 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-xl sm:text-3xl font-bold text-white"
              >
                {data.repos}
              </motion.p>
            </div>
            <div className="text-center group">
              <p className="text-blue-300 text-[10px] sm:text-xs uppercase tracking-wider mb-1 group-hover:text-blue-200 transition-colors">Contributions</p>
              <motion.p 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-xl sm:text-3xl font-bold"
              >
                {data.contributions}
              </motion.p>
            </div>
            <div className="text-center group">
              <p className="text-blue-300 text-[10px] sm:text-xs uppercase tracking-wider mb-1 group-hover:text-blue-200 transition-colors">Top Lang</p>
              <motion.p 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl sm:text-3xl font-bold text-yellow-400 underline decoration-2 underline-offset-4"
              >
                {data.topLanguage}
              </motion.p>
            </div>
          </>
        )}
      </div>

      {/* Projects Section */}
      {!loading && !error && data.repoList && data.repoList.length > 0 && (
        <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
          <h4 className="text-lg font-semibold mb-4 text-blue-400">Projects</h4>
          <div className="flex flex-wrap gap-3">
            {data.repoList.map((repo, idx) => (
              <a 
                key={idx}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-slate-800/80 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/50 rounded-lg text-sm font-medium text-slate-300 hover:text-blue-300 transition-all shadow-sm"
              >
                {repo.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GithubActivity;
