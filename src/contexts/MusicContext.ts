import { createContext } from "react";

interface MusicContextType {
    example: string;
    setExample: (value: string) => void;
}

const defaultState: MusicContextType = {
    example: 'example',
    setExample: () => {}
}

export const MusicContext = createContext<MusicContextType>(defaultState)
