import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { MusicProvider } from "./contexts/MusicProvider";
import { ThemeProvider } from "./contexts/ThemeProvider";
import { routes } from "./routes/routes";

const router = createBrowserRouter(routes);

function App() {
  return (
    <MusicProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </MusicProvider>
  );
}

export default App;
