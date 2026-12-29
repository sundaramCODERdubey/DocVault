
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  FileImage,
  FolderOpen,
  CloudUpload,
  LogOut,
  ShieldCheck,
  ArrowRight,
  LayoutDashboard,
  Files,
  Settings,
  LockKeyhole,
  Sun,
  Moon
} from "lucide-react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalDocuments: 0,
    pdfDocuments: 0,
    imageDocuments: 0,
    categoryStats: [],
  });

  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/documents/stats");

        setStats(response.data.stats || response.data);
      } catch (error) {
        console.error("Failed to fetch document statistics:", error);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/users/logout");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Logout failed.");
    }
  };

  const statCards = [
    {
      title: "Total Documents",
      value: stats.totalDocuments ?? 0,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/30",
    },
    {
      title: "PDF Documents",
      value: stats.pdfDocuments ?? 0,
      icon: FileText,
      color: "text-red-500",
      bg: "bg-red-50 dark:bg-red-900/30",
    },
    {
      title: "Images",
      value: stats.imageDocuments ?? 0,
      icon: FileImage,
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-900/30",
    },
    {
      title: "Categories",
      value: Array.isArray(stats.categoryStats) ? stats.categoryStats.length : 0,
      icon: FolderOpen,
      color: "text-orange-500",
      bg: "bg-orange-50 dark:bg-orange-900/30",
    },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors">

        <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 md:min-h-screen flex flex-col">
          <Link to="/dashboard" className="flex items-center gap-3 px-6 py-6 border-b border-slate-100 dark:border-slate-800">
            <div className="bg-blue-600 p-2 rounded-xl">
              <ShieldCheck size={25} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              Doc<span className="text-blue-600">Vault</span>
            </span>
          </Link>

          <div className="p-4 flex-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-3">
              Workspace
            </p>

            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold">
              <LayoutDashboard size={20} />
              Dashboard
            </Link>

            <Link to="/documents" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 mt-2 transition">
              <Files size={20} />
              My Documents
            </Link>

            <Link to="/upload" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 mt-2 transition">
              <CloudUpload size={20} />
              Upload Document
            </Link>

            <div className="mt-10">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-3">
                Account
              </p>

              <div className="flex items-center gap-3 px-4 py-3 text-slate-400">
                <Settings size={20} />
                Settings
                <span className="text-xs ml-auto">Soon</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
              <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg">
                <LockKeyhole size={20} className="text-blue-700 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Secure Storage</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Your files, protected</p>
              </div>
            </div>

            <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 mt-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition">
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 lg:px-10 py-5 flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Workspace / Overview</p>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <Link to="/upload" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium transition">
                <CloudUpload size={18} />
                <span className="hidden sm:inline">Upload Document</span>
                <span className="sm:hidden">Upload</span>
              </Link>
            </div>
          </header>

          <div className="p-6 lg:p-10 max-w-7xl mx-auto">
            <section className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-7 md:p-9 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <p className="text-blue-100 text-sm font-medium">YOUR PERSONAL DOCUMENT MANAGER</p>
                <h2 className="text-2xl md:text-3xl font-bold mt-3">Welcome to DocVault</h2>
                <p className="text-blue-100 mt-2 max-w-lg">
                  All your important documents, organized and accessible in one secure place.
                </p>
                <Link to="/documents" className="inline-flex items-center gap-2 mt-6 bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:bg-blue-50 transition">
                  Explore Documents
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="hidden md:flex bg-white/10 p-6 rounded-2xl">
                <FolderOpen size={75} className="text-white" />
              </div>
            </section>

            <section className="mt-9">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your Overview</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  A quick summary of your stored documents.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {statCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div key={card.title} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition">
                      <div className={`p-3 rounded-xl w-fit ${card.bg}`}>
                        <Icon size={24} className={card.color} />
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-5">{card.title}</p>
                      <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{card.value}</h3>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-9">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Quick Actions</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Manage your documents easily.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Link to="/upload" className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center gap-5 hover:border-blue-300 hover:shadow-md transition">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl">
                    <CloudUpload size={30} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 dark:text-white">Upload Document</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Store a new PDF or image.</p>
                  </div>
                  <ArrowRight size={20} className="text-slate-400 group-hover:text-blue-600 transition" />
                </Link>

                <Link to="/documents" className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center gap-5 hover:border-emerald-300 hover:shadow-md transition">
                  <div className="bg-emerald-50 dark:bg-emerald-900/30 p-4 rounded-xl">
                    <FolderOpen size={30} className="text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 dark:text-white">View Documents</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Search and manage your files.</p>
                  </div>
                  <ArrowRight size={20} className="text-slate-400 group-hover:text-emerald-600 transition" />
                </Link>
              </div>
            </section>

            <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400">
              © {new Date().getFullYear()} DocVault. Your Documents. One Secure Place.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
