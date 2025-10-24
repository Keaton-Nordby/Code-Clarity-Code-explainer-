import React from 'react';
import { useActionState } from 'react';
import { explain } from '../actions';
import CodeExplanation from './CodeExplanation';

const CodeExplainForm = () => {
  const [formState, formAction, isPending] = useActionState(explain, null);

  return (
    <>
      <form
        action={formAction}
        className="w-full max-w-3xl bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-slate-700"
      >
        <label className="block mb-2 font-semibold text-gray-200">Language:</label>
        <select
          name="language"
          className="border border-gray-600 rounded-lg p-3 w-full mb-6 bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
        </select>

        <label className="block mb-2 font-semibold text-gray-200">Your Code:</label>
        <textarea
          name="code"
          required
          placeholder="Paste your code here..."
          className="border border-gray-600 rounded-lg w-full p-4 font-mono text-sm bg-slate-700 text-white min-h-[200px] focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <button
          type="submit"
          disabled={isPending}
          className="mt-6 px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Explaining..." : "Explain Code"}
        </button>
      </form>

      {/* Pending, Result, or Error */}
      <div className="mt-4">
        {isPending && (
          <p className="bg-gray-300 w-64 p-2 rounded-sm">Thinking...</p>
        )}
        {formState?.success && formState?.data?.explanation && (
          <CodeExplanation explanation={formState.data.explanation} />
        )}
        {formState?.error && (
          <p className="bg-red-600 text-white w-full max-w-3xl p-3 rounded-lg mt-2">
            Error: {formState.error.message || "Something went wrong."}
          </p>
        )}
      </div>
    </>
  );
};

export default CodeExplainForm;

