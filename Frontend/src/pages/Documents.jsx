
import { useEffect, useState } from "react";
import {
  FileText,
  FileImage,
  Eye,
  Download,
  Trash2,
  Search,
  FolderOpen,
  Grid3X3,
  List,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const fetchDocuments = async () => {
    try {
      setError("");
      const response = await api.get("/documents/");
      setDocuments(response.data.documents || []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch documents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      setError("");
      const response = await api.get("/documents/search", {
        params: { title: searchTerm },
      });
      setDocuments(response.data.documents || []);
    } catch (error) {
      setError(error.response?.data?.message || "Search failed.");
    }
  };

  const handleFilter = async () => {
    try {
      setError("");
      const response = await api.get("/documents/filter", {
        params: {
          category: category || undefined,
          fileType: fileType || undefined,
        },
      });
      setDocuments(response.data.documents || []);
    } catch (error) {
      setError(error.response?.data?.message || "Filter failed.");
    }
  };

  const handleReset = () => {
    setSearchTerm("");
    setCategory("");
    setFileType("");
    fetchDocuments();
  };

  const handlePreview = async (id) => {
    try {
      const response = await api.get(`/documents/${id}/preview`);
      window.open(response.data.previewUrl, "_blank");
    } catch (error) {
      alert(error.response?.data?.message || "Preview failed.");
    }
  };

  const handleDownload = async (id) => {
    try {
      const response = await api.get(`/documents/${id}/download`);
      window.open(response.data.downloadUrl, "_blank");
    } catch (error) {
      alert(error.response?.data?.message || "Download failed.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/documents/${id}`);
      setDocuments((previousDocuments) =>
        previousDocuments.filter((doc) => doc._id !== id)
      );
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed.");
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading documents...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold text-slate-900">
            Doc<span className="text-blue-700">Vault</span>
          </Link>

          <div className="flex gap-3">
            <Link
              to="/dashboard"
              className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              Dashboard
            </Link>

            <Link
              to="/upload"
              className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800"
            >
              Upload Document
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              My Documents
            </h2>
            <p className="text-slate-500 mt-2">
              View, search and manage your stored documents.
            </p>
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <FolderOpen size={20} />
            <span>{documents.length} documents shown</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 mt-8 shadow-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by document title..."
                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
            >
              Search
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
            >
              <option value="">All Categories</option>
              <option value="Identity">Identity</option>
              <option value="Education">Education</option>
              <option value="Finance">Finance</option>
              <option value="Career">Career</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
            >
              <option value="">All File Types</option>
              <option value="PDF">PDF</option>
              <option value="JPG">JPG</option>
              <option value="PNG">PNG</option>
            </select>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleFilter}
                className="flex-1 bg-slate-800 text-white rounded-lg hover:bg-slate-900"
              >
                Apply Filter
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="flex-1 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {error && <p className="text-red-600 mt-6">{error}</p>}

        {!error && documents.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center mt-8 border border-slate-200">
            <FolderOpen size={45} className="mx-auto text-slate-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-800">
              No documents found
            </h3>
            <p className="text-slate-500 mt-2">
              Upload a document or change your search and filters.
            </p>
          </div>
        )}

        {documents.length > 0 && (
          <>
            <div className="flex justify-end mt-8">
              <div className="flex bg-white border border-slate-200 rounded-lg p-1 gap-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md ${
                    viewMode === "grid"
                      ? "bg-blue-100 text-blue-700"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                  title="Grid View"
                >
                  <Grid3X3 size={20} />
                </button>

                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md ${
                    viewMode === "list"
                      ? "bg-blue-100 text-blue-700"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                  title="List View"
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            <div
              className={`mt-5 ${
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "flex flex-col gap-4"
              }`}
            >
              {documents.map((doc) => (
                <div
                  key={doc._id}
                  className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition ${
                    viewMode === "list"
                      ? "flex flex-col md:flex-row md:items-center md:justify-between gap-5"
                      : ""
                  }`}
                >
                  <div className={viewMode === "list" ? "flex items-center gap-4 flex-1 min-w-0" : ""}>
                    <div className={`bg-blue-50 p-3 rounded-xl w-fit ${viewMode === "list" ? "shrink-0" : ""}`}>
                      {doc.fileType === "PDF" ? (
                        <FileText className="text-red-600" size={28} />
                      ) : (
                        <FileImage className="text-green-600" size={28} />
                      )}
                    </div>

                    <div className={viewMode === "list" ? "min-w-0" : ""}>
                      <h3 className="text-lg font-bold text-slate-900 mt-4 md:mt-0 break-words">
                        {doc.title}
                      </h3>

                      <p className="text-sm text-slate-500 mt-2">
                        Category: {doc.category}
                      </p>

                      <p className="text-sm text-slate-400 mt-2 break-all">
                        {doc.fileName}
                      </p>
                    </div>

                    <span className={`text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full ${viewMode === "list" ? "shrink-0" : "inline-block mt-3"}`}>
                      {doc.fileType}
                    </span>
                  </div>

                  <div className={viewMode === "list" ? "flex flex-wrap gap-2 md:shrink-0" : "mt-6"}>
                    <div className={viewMode === "grid" ? "grid grid-cols-2 gap-2" : "contents"}>
                      <button
                        onClick={() => handlePreview(doc._id)}
                        className="flex items-center justify-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                      >
                        <Eye size={17} />
                        Preview
                      </button>

                      <button
                        onClick={() => handleDownload(doc._id)}
                        className="flex items-center justify-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"
                      >
                        <Download size={17} />
                        Download
                      </button>
                    </div>

                    <button
                      onClick={() => handleDelete(doc._id)}
                      className={`flex items-center justify-center gap-2 border border-red-200 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 ${
                        viewMode === "grid" ? "w-full mt-3" : ""
                      }`}
                    >
                      <Trash2 size={17} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Documents;
