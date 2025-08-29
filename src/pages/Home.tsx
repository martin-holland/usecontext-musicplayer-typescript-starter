import { Button } from "@mui/material";
import { useContext } from "react";
import { MusicContext } from "../contexts/MusicContext";

const Home = () => {
  const { example, setExample } = useContext(MusicContext);

  console.log("example:", example);

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the Music Player App</p>
      <p>{example}</p>
      <Button onClick={() => setExample("example")}>Set Example</Button>
    </div>
  );
};

export default Home;
