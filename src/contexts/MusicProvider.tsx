import { useState } from "react";
import { MusicContext } from "./MusicContext";

export const MusicProvider = ({ children }: { children: React.ReactNode }) => {
  const [example, setExample] = useState("something else");

  return (
    <MusicContext.Provider value={{ example, setExample }}>
      {children}
    </MusicContext.Provider>
  );
};
