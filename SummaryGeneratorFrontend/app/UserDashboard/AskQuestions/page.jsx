import ChatPDF from "@/Components/ChatPDF";
const Analytics = () => {
  return (
    <main className="app-shell min-h-[calc(100vh-72px)] px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
      <div className="mb-8"><p className="eyebrow mb-3">Document workspace</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Ask your PDF</h1><p className="mt-2 text-sm leading-6 text-[#727b75] md:text-base">Upload a document, then ask questions in plain language.</p></div>
      <ChatPDF />
      </div>
    </main>
  );
};

export default Analytics;
