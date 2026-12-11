import SummaryPDF from "@/Components/SummaryPDF.jsx";
const HomePage = () => {
  return (
    <main className="app-shell min-h-[calc(100vh-72px)] px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
      <div className="mb-8"><p className="eyebrow mb-3">Document workspace</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Summarize a PDF</h1><p className="mt-2 text-sm leading-6 text-[#727b75] md:text-base">Get a clear overview of the ideas that matter.</p></div>
      <SummaryPDF />
      </div>
    </main>
  );
};

export default HomePage;
