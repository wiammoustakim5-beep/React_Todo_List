
import { useState } from 'react';

import './App.css';
import './index.css';

import TodoList from './components/TodoList';
import ThemeToggle from './components/ThemeToggle';
import Avatar from './components/Avatar';
import NavigationMenu from './components/NavigationMenu';

function App() {

  const [theme, setTheme] = useState('light');

  const [ouvrirMenu, setOuvrirMenu] = useState(false);

  return (
    <div className={`app ${theme}`}>

      <header className="header">

        <div className="header-left">

          <button
            className="menu-button"
            onClick={() => setOuvrirMenu(!ouvrirMenu)}
          >
            ☰
          </button>

          <h1>My Todo List</h1>

        </div>

        <div className="header-actions">

          <ThemeToggle
            theme={theme}
            setTheme={setTheme}
          />

          <Avatar />

        </div>

      </header>

      <NavigationMenu
        ouvrirMenu={ouvrirMenu}
        setOuvrirMenu={setOuvrirMenu}
      />

      <main className="main-content">
        <TodoList />
      </main>

    </div>
  );
}

export default App;
