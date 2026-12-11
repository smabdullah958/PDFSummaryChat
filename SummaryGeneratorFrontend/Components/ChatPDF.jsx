"use client";
import TextExtractedLoader from "./TextExtractedLoader";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import ChatThunck from "@/Libraries/ReduxToolkit/AsyncThunck/ChatPDFthunk";
import ChatOption from "./ChatOption";
import { ClearError } from "@/Libraries/ReduxToolkit/Slices/ChatPDFSlice";
import { FileUp } from "lucide-react";
const ChatPDF = () => {
  let dispatch = useDispatch();

  let [PdfFile, SetPdfFile] = useState(null);
  let { Loading, ShowChat, ErrorMessage } = useSelector(
    (state) => state.ChatSlice, //ChatSlice is come froma store
  );

  useEffect(() => {
    if (ErrorMessage) {
      toast.error(ErrorMessage);
      dispatch(ClearError());
    }
  }, [ErrorMessage, dispatch]);

  //show and hide chat
  let HandlePdfFile = (field) => {
    const selectedFile = field.target.files[0]; // 1. Grab the file directly
    if (!selectedFile) return;
    SetPdfFile(selectedFile); // 2. Update pdf state

    //alert for file size
    if (selectedFile.size >= 5 * 1024 * 1024) {
      toast.error("File size exceeds 5MB limit.");
      return;
    }

    const formdata = new FormData();
    formdata.append("pdf", selectedFile); // Matches your middleware body('pdf')
    // 3. Dispatch the Thunk
    dispatch(ChatThunck(formdata));
  };
  //find file size
  const FileSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <div className="flex flex-col items-center">
      <div className="surface-card w-full max-w-3xl p-5 sm:p-8">
        <div className="rounded-xl border border-dashed border-[#cdd8cf] bg-[#fafbf9] px-5 py-9 text-center sm:py-12">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf2ed] text-[#246b55]"><FileUp size={22}/></span>
          <p className="mb-1 text-sm font-semibold text-[#303a34]">Choose a PDF to chat with</p>
          <p className="mb-5 text-xs text-[#89928c]">PDF format · Up to 5 MB</p>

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
              {Loading ? (
                <TextExtractedLoader />
              ) : PdfFile ? (
                "Change file"
              ) : (
                "Browse files"
              )}
            </span>
          </label>
          {PdfFile && (
            <p className="mt-5 text-gray-600 font-medium  text-[12px] sm:text-lg lg:text-xl text-center">
              {FileSize(PdfFile.size)}
            </p>
          )}
        </div>
      </div>
      {/* show ChatOption */}
      {ShowChat && PdfFile && <ChatOption />}
    </div>
  );
};

export default ChatPDF;
