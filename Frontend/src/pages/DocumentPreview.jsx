
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, FileText } from "lucide-react";
import api from "../services/api";

function DocumentPreview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [document, setDocument] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPreview = async () => {
      try {
        const [documentsResponse, previewResponse] = await Promise.all([
          api.get("/documents/"),
          api.get(`/documents/${id}/preview`),
        ]);

        const documents = documentsResponse.data.documents || [];
        const selectedDocument = documents.find((doc) => doc._id === id);

        if (!selectedDocument) {
          throw new Error("Document not found.");
        }

        setDocument(selectedDocument);
        setPreviewUrl(previewResponse.data.previewUrl);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to load document preview."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPreview();
  }, [id]);

  const handleDownload = async () => {
    try {
      const response = await api.get(`/documents/${id}/download`);
      window.location.href = response.data.downloadUrl;
    } catch (error) {
      alert(error.response?.data?.message || "Download failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/documents")}
            className="flex items-center gap-2 text-slate-600 hover:text-blue-700"
          >
            <ArrowLeft size={20} />
            Back to Documents
          </button>

          <span className="text-xl font-bold text-slate-900">
            Doc<span className="text-blue-700">Vault</span>
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <p className="text-center mt-10 text-slate-600">
            Loading preview...
          </p>
        ) : error ? (
          <p className="text-center mt-10 text-red-600">{error}</p>
        ) : (
          <>
            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="text-red-600 shrink-0" size={30} />

                <div className="min-w-0">
                  <h1 className="text-lg font-bold text-slate-900 break-words">
                    {document.title}
                  </h1>
                  <p className="text-sm text-slate-500">
                    {document.category} · {document.fileType}
                  </p>
                </div>
              </div>

              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-2.5 rounded-lg hover:bg-blue-800"
              >
                <Download size={18} />
                Download
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              {document.fileType === "PDF" ? (
                <iframe
                  src={previewUrl}
                  title={document.title}
                  className="w-full h-[75vh]"
                />
              ) : (
                <div className="p-4 flex justify-center bg-slate-100">
                  <img
                    src={previewUrl}
                    alt={document.title}
                    className="max-w-full max-h-[75vh] object-contain"
                  />
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default DocumentPreview;
