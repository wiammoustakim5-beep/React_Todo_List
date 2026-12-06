
function NavigationMenu({ ouvrirMenu, setOuvrirMenu }) {

  return (
    <>
      {ouvrirMenu && (
        <div
          className="menu-overlay"
          onClick={() => setOuvrirMenu(false)}
        ></div>
      )}

      <nav className={`navigation-menu ${ouvrirMenu ? 'open' : ''}`}>

        <div className="navigation-header">

          <h2>My Todo List</h2>

          <button onClick={() => setOuvrirMenu(false)}>
            ×
          </button>

        </div>

        <ul>

          <li>
            <button onClick={() => setOuvrirMenu(false)}>
              <span>⌂</span>
              Dashboard
            </button>
          </li>

          <li>
            <button onClick={() => setOuvrirMenu(false)}>
              <span>☷</span>
              My Todo List
            </button>
          </li>

          <li>
            <button onClick={() => setOuvrirMenu(false)}>
              <span>▦</span>
              Calendar
            </button>
          </li>

          <li>
            <button onClick={() => setOuvrirMenu(false)}>
              <span>⚙</span>
              Settings
            </button>
          </li>

        </ul>

      </nav>
    </>
  );
}

export default NavigationMenu;
