import { useContext } from "react";
import SunIconComponent from "src/ui/Icons/SunIcon"
import ThemeContext from "src/contexts/ThemeContext";
import Button from 'src/ui/Components/Button';

const ThemeIconButton = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <Button onClick={toggleTheme}>
            <SunIconComponent color={theme === 'dark' ? "white" : "black"} size='1.5rem' />
        </Button>

    );
}

export default ThemeIconButton;