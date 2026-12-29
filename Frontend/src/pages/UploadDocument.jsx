
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  CloudUpload,
  FileText,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import api from "../services/api";

function UploadDocument() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const finalCategory =
      category === "Other" ? customCategory.trim() : category;

    if (!finalCategory) {
      setError(
        category === "Other"
          ? "Please enter a custom category."
          : "Please select a document category."
      );
      return;
    }

    if (!file) {
      setError("Please select a document.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", finalCategory);
    formData.append("file", file);

    try {
      setLoading(true);

      await api.post("/documents/upload", formData);

      setMessage("Document uploaded successfully!");

      setTitle("");
      setCategory("");
      setCustomCategory("");
      setFile(null);

      e.target.reset();

      setTimeout(() => {
        navigate("/documents");
      }, 1200);

    } catch (error) {
      setError(
        error.response?.data?.message || "Document upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2">
            <ShieldCheck size={28} className="text-blue-700" />
            <span className="text-2xl font-bold text-slate-900">
              Doc<span className="text-blue-700">Vault</span>
            </span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-slate-600 hover:text-blue-700"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex bg-blue-100 p-4 rounded-2xl">
            <CloudUpload size={35} className="text-blue-700" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mt-5">
            Upload Document
          </h1>

          <p className="text-slate-500 mt-2">
            Store your important documents securely in DocVault.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Document Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. College Marksheet"
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Document Category
              </label>

              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setCustomCategory("");
                }}
                required
                className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Category</option>
                <option value="Identity">Identity</option>
                <option value="Education">Education</option>
                <option value="Finance">Finance</option>
                <option value="Career">Career</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {category === "Other" && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Enter Custom Category
                </label>

                <input
                  type="text"
                  list="category-suggestions"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. Property, Insurance, Medical"
                  maxLength={40}
                  required
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <datalist id="category-suggestions">
                  <option value="Property" />
                  <option value="Insurance" />
                  <option value="Medical" />
                  <option value="Vehicle" />
                  <option value="Personal" />
                  <option value="Travel" />
                  <option value="Legal" />
                </datalist>

                <p className="text-sm text-slate-400 mt-2">
                  Choose a suggestion or type your own category.
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Select Document
              </label>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-10 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                <FileText size={38} className="text-blue-600 mb-3" />

                <span className="font-medium text-slate-700 text-center">
                  {file ? file.name : "Click here to select a file"}
                </span>

                <span className="text-sm text-slate-400 mt-2">
                  PDF, JPG or PNG (Maximum 5 MB)
                </span>

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files[0] || null)}
                />
              </label>
            </div>

            {message && (
              <p className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                <CheckCircle size={18} />
                {message}
              </p>
            )}

            {error && (
              <p className="text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white font-semibold py-3 rounded-lg hover:bg-blue-800 disabled:opacity-60"
            >
              {loading ? "Uploading..." : "Upload Document"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-400 mt-6">
          Your documents are stored in your personal DocVault account.
        </p>
      </main>
    </div>
  );
}

export default UploadDocument;
