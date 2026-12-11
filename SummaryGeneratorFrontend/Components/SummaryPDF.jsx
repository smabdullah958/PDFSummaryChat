"use client";
import { useState, useEffect } from "react";
import SummaryOptions from "./SummaryOptions";
import { useDispatch, useSelector } from "react-redux";
import PDFLoader from "./ChatLoader";
import DisplaySummary from "./DisplaySummary";
import toast from "react-hot-toast";
import { clearError } from "@/Libraries/ReduxToolkit/Slices/SummarySlice";
import { FileUp } from "lucide-react";
const SummaryPDF = () => {
  let dispatch = useDispatch();
  let { Loading, success, errorMessage, Summary } = useSelector(
    //SummarySlice is come froma  store
    (state) => state.SummarySlice,
  );

  let [PdfFile, SetPdfFile] = useState(null);
  //show other options
  let [ShowOptions, SetShowOptions] = useState(false);
  let HandlePdfFile = (field) => {
    SetPdfFile(field.target.files[0]);
    SetShowOptions(true);
  };
  //find file size
  const FileSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(clearError());
    }
    return () => {
      dispatch(clearError());
    };
  }, [errorMessage, dispatch]);

  return (
    <div className="flex flex-col items-center">
      <div className="surface-card w-full max-w-3xl p-5 sm:p-8">
        <div className="rounded-xl border border-dashed border-[#cdd8cf] bg-[#fafbf9] px-5 py-9 text-center sm:py-12">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2ed] text-[#246b55]"><FileUp size={22}/></span>
          <p className="mb-1 text-sm font-semibold text-[#303a34]">Choose a PDF to summarize</p>
          <p className="mb-5 text-xs text-[#89928c]">PDF files, up to 5 MB</p>

          {PdfFile && (
            <p className="text-gray-700 my-2 text-sm max-w-[90vw] text-center">
              {PdfFile.name}
            </p>
          )}

          <input
            type="file"
            name="pdf"
            accept="application/pdf"
            onChange={HandlePdfFile}
            className="hidden"
            id="pdf-upload"
          />
          <label
            htmlFor="pdf-upload"
            className="mx-auto flex h-11 w-fit items-center justify-center rounded-lg bg-[#246b55] px-5 text-sm font-semibold text-white transition hover:bg-[#194d3d]"
          >
            <span>
              {PdfFile ? "Change file" : "Browse files"}
            </span>
          </label>
          {PdfFile && (
            <p className="mt-5 text-gray-600 font-medium  text-[12px] sm:text-lg lg:text-xl text-center">
              {FileSize(PdfFile.size)}
            </p>
          )}
        </div>
      </div>
      {/* //show summary options */}
      {ShowOptions && PdfFile && <SummaryOptions PdfFile={PdfFile} />}
      {/* //sho loader */}
      {Loading && <PDFLoader />}
      {success && PdfFile && Summary && <DisplaySummary />}
    </div>
  );
};

export default SummaryPDF;
