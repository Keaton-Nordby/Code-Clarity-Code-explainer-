import { useState } from "react";
import logo from "../assets/logo.png";
import AboutModal from "./AboutModal";
import SavedSnippetModal from "./SavedSnippetModal";

const Header = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);

  return (
    <>
      <header className="flex justify-between items-center w-full max-w-5xl mb-8 px-4 py-3 bg-slate-900 rounded-xl shadow-lg">
        <img 
          src={logo} 
          alt="Code Clarify Logo" 
          className="h-20 w-20 rounded-md shadow-sm transform transition duration-300 hover:scale-105 hover:shadow-md" 
        />
        <nav className="flex gap-6 text-gray-300 font-medium">
          <button 
            onClick={() => setIsAboutOpen(true)} 
            className="hover:text-white transition cursor-pointer"
          >
            About
          </button>
          <button 
            onClick={() => setIsSavedOpen(true)} 
            className="hover:text-white transition cursor-pointer"
          >
            Saved Snippets
          </button>
          <a href="#" className="hover:text-white transition cursor-pointer">GitHub</a>
        </nav>
      </header>

      {isAboutOpen && <AboutModal onClose={() => setIsAboutOpen(false)} />}
      {isSavedOpen && <SavedSnippetModal onClose={() => setIsSavedOpen(false)} />}
    </>
  );
};

export default Header;

