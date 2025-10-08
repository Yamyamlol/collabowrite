import { useParams } from "react-router-dom";
import Navbar from "../components/ui/Navbar";
import EditorWindow from "../components/editor/Editor"; // Placeholder

function DocPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen w-full bg-[var(--brand-gray-light)] text-[var(--brand-gray-dark)] font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Header Section */}
      <header className="px-[var(--spacing-lg)] py-[var(--spacing-md)] border-b border-gray-300 flex items-center justify-between">
        <h1 className="text-3xl font-cursive text-[var(--brand-blue)]">
          CollaboWrite
        </h1>
        <span className="text-sm text-gray-500">Document ID: {id}</span>
      </header>

      {/* Editor */}
      <main className="p-[var(--spacing-lg)] h-[calc(100%-80px)] overflow-auto bg-[var(--brand-white)] rounded-md shadow-sm">
        <EditorWindow />
      </main>
    </div>
  );
}

export default DocPage;
