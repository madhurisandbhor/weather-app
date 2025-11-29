import { useState } from 'react'
import Header from './components/Header';
import Main from './components/Main';
import ThemeContext, { type Theme } from './contexts/ThemeContext';
import './App.css';


function App() {
  const currentTheme = localStorage.getItem('theme') || 'light';
  const [theme, setTheme] = useState<Theme>(currentTheme as unknown as Theme);
  document.documentElement.setAttribute('data-theme', theme);

  const toggleTheme = () => {
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  }

  return (
    <ThemeContext.Provider value={{
      theme,
      toggleTheme
    }}>
      <Header />
      <Main />
    </ThemeContext.Provider>
  )
}

export default App
