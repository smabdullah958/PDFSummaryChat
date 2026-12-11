"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Loader from "./ButtonLoader";
import ReactMarkdown from "react-markdown";
import { FileText, Send } from "lucide-react";

let URL = process.env.NEXT_PUBLIC_BackendURL;

const ChatOption = () => {
  const [Question, SetQuestion] = useState("");
  const [Answere, SetAnswere] = useState([]);
  const [loading, setLoading] = useState(false);
  let [Error, ErrorMessage] = useState("");

  const { ChatID } = useSelector((state) => state.ChatSlice);

  const CallAPI = async () => {
    if (!Question.trim()) return;

    const userMessage = { type: "question", text: Question };

    SetAnswere((prev) => [...prev, userMessage]);
    SetQuestion("");
    setLoading(true);
    let response;
    try {
      response = await axios.post(
        `${URL}/PDFChat/ask`,
        { Question, ChatID },
        { withCredentials: true },
      );

      const BotAnswere = {
        text: response.data.answere, //ansere is come from  a backend
      };

      SetAnswere((prev) => [...prev, BotAnswere]);
    } catch (error) {
      SetAnswere((prev) => [...prev, { text: "Something went wrong..." }]);
      ErrorMessage(response.data.errorMessage);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (Error) {
      toast.error(ErrorMessage);
    }
  }, [ErrorMessage]);

  return (
    <div className="surface-card mx-auto flex h-[min(72vh,780px)] w-full max-w-5xl flex-col overflow-hidden">
      {/* ===== Header ===== */}
      <div className="flex items-center gap-3 border-b border-[#edf0ec] bg-white px-5 py-4 sm:px-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2ed] text-[#246b55]"><FileText size={18}/></div>
        <div>
          <h2 className="text-sm font-semibold text-[#202522]">PDF assistant</h2>
          <p className="text-xs text-[#828c85]">
            Ask anything about your document
          </p>
        </div>
      </div>

      {/* ===== Chat Area ===== */}
      <div className="flex-1 space-y-5 overflow-y-auto bg-[#f8f9f7] p-4 sm:p-6">
        {Answere.map((ans, index) => (
          <div
            key={index}
            className={`flex ${
              ans.type === "question" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 text-sm leading-6 ${
                ans.type === "question"
                  ? "rounded-2xl rounded-br-md bg-[#246b55] text-white"
                  : "surface-card rounded-2xl rounded-bl-md text-[#39443d]"
              }`}
            >
              <ReactMarkdown>{ans.text}</ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="surface-card rounded-2xl rounded-bl-md px-5 py-3">
              <Loader />
            </div>
          </div>
        )}
      </div>

      {/* ===== Input Area ===== */}
      <div className="border-t border-[#edf0ec] bg-white px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={Question}
            onChange={(e) => SetQuestion(e.target.value)}
            placeholder="Type your question..."
            className="field-control flex-1 rounded-xl bg-[#f8f9f7]"
            onKeyDown={(e) => e.key === "Enter" && CallAPI()}
          />

          <button
            onClick={CallAPI}
            className="primary-button h-11 px-4 text-sm"
          >
            <span className="hidden sm:inline">Send</span><Send size={16}/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatOption;
