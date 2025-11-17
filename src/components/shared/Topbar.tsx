import React, { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const Topbar: React.FC<{ open: boolean; setOpen: (v: boolean) => void }> = ({
  setOpen,
}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    setIsDarkMode((prev) => !prev);
    if (!isDarkMode) {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="h-14 bg-white border-b border-gray-200 px-6 flex items-center gap-4 dark:bg-gray-800 dark:border-gray-700">

      {/* MOBILE MENU BUTTON */}
      <button
        className="lg:hidden bg-white dark:bg-gray-700 p-2 rounded-md shadow-md"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      <div className="text-sm font-semibold dark:text-white">RAOSVISA</div>

      <div className="flex-1">
        <input
          placeholder="Search Student / University / Country"
          className="w-full max-w-2xl border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
      </div>

      <button title="Toggle Dark Mode " className="cursor-pointer" onClick={toggleDark}>
        {isDarkMode ? (
          <FaMoon className="text-2xl dark:text-white" />
        ) : (
          <FaSun className="text-2xl text-yellow-500" />
        )}
      </button>
    </div>
  );
};

export default Topbar;
