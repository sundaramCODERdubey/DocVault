import { Link } from "react-router-dom";
import { ShieldCheck, FileText, Lock, CloudUpload } from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-700">DocVault</h1>

        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2 text-slate-700 font-medium hover:text-blue-700">
            Login
          </Link>

          <Link to="/register" className="px-5 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800">
            Register
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center">
        <div className="bg-blue-100 p-4 rounded-2xl mb-6">
          <ShieldCheck size={48} className="text-blue-700" />
        </div>

        <h2 className="text-5xl font-bold text-slate-900 mb-6">
          Your Documents.
          <span className="block text-blue-700">One Secure Place.</span>
        </h2>

        <p className="max-w-2xl text-lg text-slate-600 mb-8">
          Store, organize and access all your important documents securely from one simple platform.
        </p>

        <Link to="/register" className="px-8 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800">
          Get Started
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <Lock className="mx-auto text-blue-700 mb-4" size={32} />
            <h3 className="font-bold text-xl mb-2">Secure Storage</h3>
            <p className="text-slate-600">Keep your documents protected in one place.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm">
            <FileText className="mx-auto text-blue-700 mb-4" size={32} />
            <h3 className="font-bold text-xl mb-2">Easy Organization</h3>
            <p className="text-slate-600">Organize documents by category and title.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm">
            <CloudUpload className="mx-auto text-blue-700 mb-4" size={32} />
            <h3 className="font-bold text-xl mb-2">Quick Access</h3>
            <p className="text-slate-600">Upload and access your files whenever needed.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;