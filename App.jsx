
import { useState, useEffect } from "react";
import "./App.css";

const themes = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden"
];

function App() {

  // Charger les tâches sauvegardées
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("todo-tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Charger le thème sauvegardé
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("todo-theme") || "light";
  });

  // Champ de saisie
  const [newTask, setNewTask] = useState("");

  // Menu latéral
  const [menuOpen, setMenuOpen] = useState(false);

  // Filtre des tâches
  const [filter, setFilter] = useState("all");

  // Sauvegarde automatique des tâches
  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Sauvegarde automatique du thème
  useEffect(() => {
    localStorage.setItem("todo-theme", theme);
  }, [theme]);

  // Ajouter une tâche
  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      date: new Date().toLocaleDateString("fr-FR"),
      completed: false
    };

    setTasks((previous) => [...previous, task]);
    setNewTask("");
  };

  // Terminer ou réactiver une tâche
  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Supprimer une tâche
  const deleteTask = (id) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  // Changer le thème
  const selectTheme = (selectedTheme) => {
    setTheme(selectedTheme);
    setMenuOpen(false);
  };

  // Basculer Light / Dark
  const toggleDarkMode = () => {
    setTheme((previous) =>
      previous === "dark" ? "light" : "dark"
    );
  };

  // Statistiques
  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  // Filtrer les tâches
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="app" data-theme={theme}>

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <div className="nav-left">

          <button
            className="icon-button hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>

          <span className="brand">
            To-Do App
          </span>

        </div>

        <div className="nav-right">

          <div className="nav-counter">
            <span>☷</span>
            <span>{completedCount}/{tasks.length}</span>
          </div>

          <button
            className="icon-button sun-button"
            onClick={toggleDarkMode}
            title="Changer de mode"
            aria-label="Changer de thème clair ou sombre"
          >
            {theme === "dark" ? "☾" : "☀"}
          </button>

          <div className="avatar">
            U
          </div>

        </div>

      </header>

      {/* ================= SIDEBAR ================= */}

      {menuOpen && (
        <>
          <div
            className="menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="theme-sidebar">

            <div className="sidebar-header">

              <h2>Thèmes</h2>

              <button
                className="close-button"
                onClick={() => setMenuOpen(false)}
              >
                ✕
              </button>

            </div>

            <p className="sidebar-description">
              Choisissez l'apparence de votre application.
            </p>

            <div className="theme-list">

              {themes.map((item) => (

                <button
                  key={item}
                  className={`theme-option ${
                    theme === item ? "selected" : ""
                  }`}
                  onClick={() => selectTheme(item)}
                >

                  <span className="theme-name">
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </span>

                  {theme === item && <span>✓</span>}

                </button>

              ))}

            </div>

          </aside>
        </>
      )}

      {/* ================= MAIN ================= */}

      <main className="main-content">

        <div className="page-heading">

          <div>
            <h1>Ma To-Do List</h1>

            <p className="page-subtitle">
              Organisez vos journées et atteignez vos objectifs.
            </p>
          </div>

        </div>

        {/* FORMULAIRE */}

        <form className="add-task-container" onSubmit={addTask}>

          <input
            type="text"
            placeholder="Nouvelle tâche..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />

          <button type="submit" className="add-button">
            + Ajouter
          </button>

        </form>

        {/* STATISTIQUES */}

        <div className="statistics">

          <div className="stat-card">
            <span>Total des tâches</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="stat-card">
            <span>En attente</span>
            <strong>{pendingCount}</strong>
          </div>

          <div className="stat-card">
            <span>Terminées</span>
            <strong>{completedCount}</strong>
          </div>

        </div>

        {/* FILTRES */}

        <div className="filter-container">

          <button
            className={filter === "all" ? "filter-active" : ""}
            onClick={() => setFilter("all")}
          >
            Toutes
          </button>

          <button
            className={filter === "pending" ? "filter-active" : ""}
            onClick={() => setFilter("pending")}
          >
            En attente
          </button>

          <button
            className={filter === "completed" ? "filter-active" : ""}
            onClick={() => setFilter("completed")}
          >
            Terminées
          </button>

        </div>

        {/* LISTE DES TACHES */}

        <section className="task-list">

          {filteredTasks.length === 0 ? (

            <div className="empty-message">

              <span>📝</span>

              <h3>Aucune tâche trouvée</h3>

              <p>
                Ajoutez une nouvelle tâche pour commencer.
              </p>

            </div>

          ) : (

            filteredTasks.map((task) => (

              <article
                className={`task-item ${
                  task.completed ? "completed" : ""
                }`}
                key={task.id}
              >

                <div className="task-information">

                  <h3>{task.title}</h3>

                  <p>
                    Ajoutée le {task.date}
                  </p>

                </div>

                <div className="task-actions">

                  <button
                    className="complete-button"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? "Réactiver" : "Terminer"}
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Supprimer la tâche"
                    title="Supprimer"
                  >
                    ✕
                  </button>

                </div>

              </article>

            ))

          )}

        </section>

        {/* PROGRESSION */}

        {tasks.length > 0 && (

          <div className="progress-section">

            <div className="progress-information">
              <span>Progression</span>
              <strong>
                {Math.round((completedCount / tasks.length) * 100)}%
              </strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${(completedCount / tasks.length) * 100}%`
                }}
              />
            </div>

          </div>

        )}

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-column footer-description">

          <h2>To-Do App</h2>

          <p>
            Gérez vos tâches efficacement avec style et simplicité.
            Organisez votre temps et restez productif chaque jour.
          </p>

        </div>

        <div className="footer-column">

          <h3>Liens Utiles</h3>

          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#contact">Contact</a>
          <a href="#confidentialite">Politique de confidentialité</a>

        </div>

        <div className="footer-column">

          <h3>Ressources</h3>

          <a href="#documentation">Documentation</a>
          <a href="#faq">FAQ</a>
          <a href="#blog">Blog</a>

        </div>

        <div className="footer-column">

          <h3>Suivez-nous</h3>

          <div className="social-icons">
            <a href="https://github.com" aria-label="GitHub">◉</a>
            <a href="https://twitter.com" aria-label="Twitter">♥</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          </div>

          <p>
            © 2026 To-Do App. Tous droits réservés.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
