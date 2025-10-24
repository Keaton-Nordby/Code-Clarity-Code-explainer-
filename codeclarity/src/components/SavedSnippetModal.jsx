import React, { useState, useRef } from "react";

const SavedSnippetsModal = ({ onClose }) => {
  // Fake snippets for demo
  const fakeSnippets = [
    {
      code: `function add(a, b) {\n  return a + b;\n}`,
      explanation: "This function takes two numbers and returns their sum."
    },
    {
      code: `const greet = (name) => {\n  console.log('Hello ' + name);\n}`,
      explanation: "A simple arrow function that prints a greeting to the console."
    },
    {
      code: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`,
      explanation: "This loop prints numbers 0 through 4 to the console."
    }
  ];

  const [expandedIndex, setExpandedIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl shadow-xl max-w-3xl w-full p-6 relative max-h-[80vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold cursor-pointer"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">Saved Snippets</h2>

        {fakeSnippets.length === 0 ? (
          <p className="text-gray-300">No saved snippets yet. Once you explain some code, it will appear here!</p>
        ) : (
          <ul className="space-y-4">
            {fakeSnippets.map((snippet, idx) => {
              const isExpanded = expandedIndex === idx;
              return (
                <li 
                  key={idx} 
                  className="bg-slate-700 rounded-lg p-4 cursor-pointer hover:bg-slate-600 transition"
                  onClick={() => toggleExpand(idx)}
                >
                  <pre className="font-mono text-sm text-gray-100 truncate">{snippet.code}</pre>
                  <div
                    ref={(el) => contentRefs.current[idx] = el}
                    style={{
                      maxHeight: isExpanded ? contentRefs.current[idx]?.scrollHeight + "px" : "0px",
                      transition: "max-height 0.3s ease",
                      overflow: "hidden"
                    }}
                    className="mt-2 text-gray-300"
                  >
                    <p className="font-semibold mb-1">Explanation:</p>
                    <p className="text-sm whitespace-pre-line">{snippet.explanation}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SavedSnippetsModal;

