
import { useState } from 'react';
import TodoItem from './TodoItem';

function TodoList() {

  const [tache, setTache] = useState('');

  const [taches, setTaches] = useState([]);

  function ajouterTache() {

    if (tache.trim() === '') {
      return;
    }

    const nouvelleTache = {
      id: Date.now(),
      texte: tache,
      date: new Date().toLocaleDateString('fr-FR')
    };

    setTaches([...taches, nouvelleTache]);

    setTache('');
  }

  function supprimerTache(id) {

    const nouvellesTaches = taches.filter(
      (t) => t.id !== id
    );

    setTaches(nouvellesTaches);
  }

  return (
    <div className="todo-container">

      <h2>Mes tâches</h2>

      <div className="todo-form">

        <input
          type="text"
          placeholder="Ajouter une nouvelle tâche..."
          value={tache}
          onChange={(e) => setTache(e.target.value)}
        />

        <button onClick={ajouterTache}>
          Ajouter
        </button>

      </div>

      <div className="todo-list">

        {taches.map((t) => (
          <TodoItem
            key={t.id}
            tache={t}
            supprimerTache={supprimerTache}
          />
        ))}

      </div>

    </div>
  );
}

export default TodoList;
