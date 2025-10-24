import React from "react";

const AboutModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl shadow-xl max-w-2xl p-8 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold text-white mb-4">About Code Clarify</h2>
        <p className="mb-4 text-gray-300">
          Code Clarify is a simple, intuitive tool designed to help developers better understand and retain their code. 
          Instead of struggling to recall logic or reasoning behind a snippet, you can paste your code, select the language, 
          and instantly receive a clear explanation.
        </p>
        <p className="mb-4 text-gray-300">
          This tool is especially useful for studying, practicing, or reviewing problems like LeetCode challenges. 
          By keeping both your code and its explanation together, you can save time, reinforce learning, and easily revisit 
          past solutions without relying on memory alone.
        </p>
        <p className="text-gray-300">
          Code Clarify is built with efficiency and clarity in mind - helping developers save, review, and understand code 
          in a single, streamlined interface.
        </p>
      </div>
    </div>
  );
}

export default AboutModal;
