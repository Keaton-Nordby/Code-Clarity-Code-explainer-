import React from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const CodeExplanation = ({ explanation }) => {
  return (
    <div className="w-full max-w-4xl mt-6 bg-slate-800/80 backdrop-blur-sm p-6 rounded-3xl shadow-xl border border-slate-700">
      <h2 className="text-2xl font-bold mb-4 text-blue-400">Explanation</h2>
      <div className="
        prose prose-invert
        text-white
        prose-p:text-white
        prose-li:text-white
        prose-headings:text-blue-400
        prose-h1:text-blue-400
        prose-h2:text-blue-400
        prose-h3:text-blue-400
        prose-h4:text-blue-400
        prose-h5:text-blue-400
        prose-h6:text-blue-400
        prose-code:bg-gray-700
        prose-code:text-green-300
        prose-pre:bg-gray-900
        prose-pre:text-green-300
        prose-li:mb-2
        prose-blockquote:border-l-4
        prose-blockquote:border-blue-400
        prose-blockquote:text-white
      ">
        <Markdown remarkPlugins={[remarkGfm]}>
          {explanation}
        </Markdown>
      </div>
    </div>
  );
};

export default CodeExplanation;

