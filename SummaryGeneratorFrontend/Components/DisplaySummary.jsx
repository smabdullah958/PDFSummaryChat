"use client";

import ReactMarkdown from "react-markdown";
import { useSelector } from "react-redux";
const DisplaySummary = () => {
  //PDFSlice is come foram a store bro
  let { Summary, success } = useSelector((state) => state.SummarySlice);

  // If there is an error, don't show the summary box at all
  if (!success || !Summary) return null;

  return (
    <div>
      {/* display summary */}
      {Summary && success && (
        <div className="surface-card mt-5 mb-12 w-full max-w-3xl p-5 sm:p-8">
          <h2 className="mb-4 text-base font-semibold">Your summary</h2>
          <div className="prose prose-sm max-w-none whitespace-pre-wrap overflow-y-auto max-h-[32rem] border-t border-[#edf0ec] pt-5 pr-3 text-sm leading-7 text-[#46514a]">
            <ReactMarkdown>{Summary}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplaySummary;
