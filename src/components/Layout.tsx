import { Button, useTheme } from "@mui/material";
import { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { ThemeContext } from "../contexts/ThemeContext";

const Layout = () => {
  const theme = useTheme(); // gets the current theme
  const { toggleColorMode } = useContext(ThemeContext);

  return (
    <div>
      <nav style={{ padding: "1rem", backgroundColor: "#f0f0f0" }}>
        <ul
          style={{ display: "flex", gap: "1rem", listStyle: "none", margin: 0 }}
        >
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/player">Player</Link>
          </li>
        </ul>
        <Button onClick={() => toggleColorMode()}>Change Theme</Button>
      </nav>
      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
