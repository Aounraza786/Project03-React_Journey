/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  const handleThemeToogle = () => {
    return setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };
  return (
    <ThemeContext.Provider value={{ theme, handleThemeToogle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const DarkLIght = () => {
  const { theme, handleThemeToogle } = useContext(ThemeContext);
  return (
    <div
      className={`p-4 h-lvh flex flex-col justify-center items-center ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}
    >
      <h2
        className={`my-4 text-xl ${theme === "light" ? "text-gray-800" : "text-white"}`}
      >
        Dark Light Mode Website
      </h2>
      <p
        className={`my-4 text-xl ${theme === "light" ? "text-gray-800" : "text-white"}`}
      >
        Welcomt To Toggle Theme Website
      </p>
      <button
        onClick={handleThemeToogle}
        className="bg-blue-500 hover:bg-blue-600 text-white rounded-md mt-4 p-4"
      >
        {theme === "dark" ? "Switch To Light Mode" : "Switch To Dark Mode"}
      </button>
    </div>
  );
};
