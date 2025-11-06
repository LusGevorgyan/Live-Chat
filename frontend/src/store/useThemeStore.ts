import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = 
    "light" | 
    "dark" | 
    "cupcake" | 
    "bumblebee" | 
    "emerald" | 
    "corporate" | 
    "synthwave" | 
    "retro" | 
    "cyberpunk" | 
    "valentine" | 
    "halloween" | 
    "garden" | 
    "forest" | 
    "aqua" | 
    "lofi" | 
    "pastel" | 
    "fantasy" | 
    "wireframe" | 
    "black" | 
    "luxury" | 
    "dracula" | 
    "cmyk" | 
    "autumn" | 
    "business" | 
    "acid" | 
    "lemonade" | 
    "night" | 
    "coffee" | 
    "winter";

interface ThemeState {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            theme: "light",
            setTheme: (theme: Theme) => set({ theme }),
            toggleTheme: () =>
                set((state) => ({
                    theme: state.theme === "light" ? "dark" : "light",
                })),
        }),
        {
            name: "theme",
        }
    )
);