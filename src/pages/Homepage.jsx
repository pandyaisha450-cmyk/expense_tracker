
import Expenselist from "../components/Expenselist";
import "../styles/HomePage.css"
import { useTheme } from "../context/ThemeContext";

export default function Homepage() {
    const {theme} = useTheme();
    
    return(
        <main className={`home-page ${theme}`}>
        
        <Expenselist/>
        </main>
    );
}