import { useEffect, useState } from "react";
import { Moon, Sun, UserCircle } from "lucide-react";

export default function Header() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      darkMode
    );

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <header className="flex h-16 items-center
      justify-between border-b border-slate-200
      bg-white px-4 md:px-6 dark:border-slate-700
      dark:bg-slate-900">

      <div>
        <h2 className="font-semibold">Workspace</h2>
        <p className="text-xs text-slate-500">
          Business Management
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle color theme"
          className="rounded-lg p-2
            hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} />
          <span className="hidden text-sm md:block">
            Demo Admin
          </span>
        </div>
      </div>
    </header>
  );
}
