
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  FileImage,
  FolderOpen,
  CloudUpload,
  LogOut,
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalDocuments: 0,
    pdfDocuments: 0,
    imageDocuments: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/documents/stats");
        setStats(response.data.stats);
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
      value: stats.totalDocuments,
      icon: FileText,
      color: "text-blue-700",
      bg: "bg-blue-100",
    },
    {
      title: "PDF Documents",
      value: stats.pdfDocuments,
      icon: FileText,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      title: "Images",
      value: stats.imageDocuments,
      icon: FileImage,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Categories",
      value: 5,
      icon: FolderOpen,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link to="/dashboard" className="flex items-center gap-2">
            <ShieldCheck size={30} className="text-blue-700" />
            <span className="text-2xl font-bold text-slate-900">
              Doc<span className="text-blue-700">Vault</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/documents"
              className="px-4 py-2 text-slate-700 font-medium hover:bg-slate-100 rounded-lg"
            >
              My Documents
            </Link>

            <Link
              to="/upload"
              className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800"
            >
              <CloudUpload size={18} />
              Upload
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Dashboard
            </h2>
            <p className="text-slate-500 mt-2">
              Manage all your important documents in one place.
            </p>
          </div>

          <Link
            to="/upload"
            className="flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900"
          >
            Upload new document
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className={`w-12 h-12 ${card.bg} rounded-xl flex items-center justify-center`}>
                  <Icon size={25} className={card.color} />
                </div>

                <p className="text-slate-500 mt-5">{card.title}</p>
                <h3 className="text-3xl font-bold text-slate-900 mt-1">
                  {card.value}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 mt-10">
          <h3 className="text-xl font-bold text-slate-900">
            Quick Actions
          </h3>

          <p className="text-slate-500 mt-2">
            What would you like to do today?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            <Link
              to="/upload"
              className="flex items-center gap-4 p-5 border border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition"
            >
              <div className="bg-blue-100 p-3 rounded-xl">
                <CloudUpload className="text-blue-700" size={28} />
              </div>

              <div>
                <h4 className="font-semibold text-slate-900">
                  Upload Document
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  Add a new PDF or image.
                </p>
              </div>
            </Link>

            <Link
              to="/documents"
              className="flex items-center gap-4 p-5 border border-slate-200 rounded-xl hover:border-green-400 hover:bg-green-50 transition"
            >
              <div className="bg-green-100 p-3 rounded-xl">
                <FolderOpen className="text-green-700" size={28} />
              </div>

              <div>
                <h4 className="font-semibold text-slate-900">
                  View Documents
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  Search and manage your files.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
