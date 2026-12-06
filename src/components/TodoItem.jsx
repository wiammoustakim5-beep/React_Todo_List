
function TodoItem({ tache, supprimerTache }) {

  return (
    <div className="todo-item">

      <div className="task-info">

        <h3>{tache.texte}</h3>

        <p>Date d'ajout : {tache.date}</p>

      </div>

      <button
        className="delete-button"
        onClick={() => supprimerTache(tache.id)}
      >
        Supprimer
      </button>

    </div>
  );
}

export default TodoItem;
