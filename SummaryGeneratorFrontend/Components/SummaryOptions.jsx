"use client";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import SummaryThunck from "@/Libraries/ReduxToolkit/AsyncThunck/SummaryThunck";
import Loader from "@/Components/ButtonLoader";
import toast from "react-hot-toast";
const SummaryOptions = ({ PdfFile }) => {
  let dispatch = useDispatch();
  //for other opton
  let [options, SetOptions] = useState({
    Language: "English",
    Format: "Paragraph",
    Length: "Short",
  });

  //PDFSlice is come foram a store bro
  let { Loading } = useSelector((state) => state.SummarySlice);

  //handle dropdown
  let HandleDropDown = (values) => {
    SetOptions((previous) => ({
      ...previous,
      [values.target.name]: values.target.value,
    }));
  };

  let handleForm = (data) => {
    data.preventDefault();
    const formdata = new FormData();

    //alert for file size
    if (PdfFile.size >= 5 * 1024 * 1024) {
      toast.error("File size exceeds 5MB limit.");
      return;
    }

    formdata.append("pdf", PdfFile); // Matches your middleware body('pdf')
    formdata.append("Language", options.Language);
    formdata.append("Format", options.Format);
    formdata.append("Length", options.Length);
    // 3. Dispatch the Thunk
    dispatch(SummaryThunck(formdata));
  };

  return (
    <div
      className="surface-card mt-5 w-full max-w-3xl p-5 sm:p-8"
    >
      <h1 className="mb-5 text-base font-semibold tracking-tight">Summary preferences</h1>
      <label className="field-label" htmlFor="summary-language">Language</label>
      <select
        onChange={HandleDropDown}
        value={options.Language}
        name="Language"
        id="summary-language" className="field-control mb-4"
      >
        <option value="English">English</option>
        <option value="Urdu">Urdu</option>
        <option value="Hindi">Hindi</option>
        <option value="Balochi">Balochi</option>
        <option value="Pashto">Pashto</option>
      </select>
      <label className="field-label" htmlFor="summary-format">Format</label>
      <select
        onChange={HandleDropDown}
        value={options.Format}
        name="Format"
        id="summary-format" className="field-control mb-4"
      >
        <option value="Paragraph">Paragraph</option>
        <option value="Bullet Points">Bullet Points</option>
      </select>
      <label className="field-label" htmlFor="summary-length">Length</label>
      <select
        onChange={HandleDropDown}
        value={options.Length}
        name="Length"
        id="summary-length" className="field-control"
      >
        <option value="Short">Short</option>
        <option value="Detail">Detail</option>
      </select>
      <button
        onClick={handleForm}
        className={`primary-button mt-6 min-h-12 w-full px-4 text-sm ${Loading ? "opacity-50" : ""}`}
      >
        {Loading ? <Loader /> : "Generate Summary"}
      </button>
    </div>
  );
};

export default SummaryOptions;
