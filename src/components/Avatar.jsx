
import { useState } from 'react';

function Avatar() {

  const [ouvrirMenu, setOuvrirMenu] = useState(false);

  return (
    <div className="avatar-container">

      <button
        className="avatar-button"
        onClick={() => setOuvrirMenu(!ouvrirMenu)}
      >
        <img
          src="/src/images/avatar.jpg"
          alt="Avatar"
          className="avatar-image"
        />
      </button>

      {ouvrirMenu && (

        <div className="account-menu">

          <h3>COMPTE</h3>

          <div className="account-info">

            <div className="avatar-circle">
              <img
                  src="/src/images/avatar.jpg"
                  alt="Avatar"
                  className="avatar-image"
              />
            </div>

            <div>
              <p>Utilisateur</p>
              <small>wiame@gmail.com</small>
            </div>

          </div>

          <button>Paramètres</button>

          <button
            onClick={() => setOuvrirMenu(false)}
          >
            Déconnexion
          </button>

        </div>

      )}

    </div>
  );
}

export default Avatar;
