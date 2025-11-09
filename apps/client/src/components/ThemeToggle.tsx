import { Sun, Moon } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import "../styles/themeToggle.scss";
import { toggleTheme } from "../store/themeSlice";

function ThemeToggle() {
    const dispatch = useAppDispatch();
    const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);
    return <button onClick={() => dispatch(toggleTheme())}>{isDarkMode ? <Moon /> : <Sun />}</button>;
}

export default ThemeToggle;
