import { useContext } from "react";
import { useTheme } from "./Context";

export default function ProductCard() {
  const { theme, toggle } = useContext(useTheme);
  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h1>{theme}</h1>
      <button onClick={toggle}>toggle</button>
    </div>
  );
}
