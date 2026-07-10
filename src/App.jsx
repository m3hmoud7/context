import { useState } from "react";

import { useTheme } from "./Context";
import Product from "./Product";

export default function App() {
  const [theme, setTheme] = useState("light");

  function btnToggle() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <useTheme.Provider
      value={{
        theme: theme,
        toggle: btnToggle,
      }}
    >
      <Product />
    </useTheme.Provider>
  );
}
