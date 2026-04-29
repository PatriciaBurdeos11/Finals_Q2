import { Routes, Route, Link } from "react-router-dom";
import { useTheme } from "./context/ThemeContext";
import { themes } from "./context/ThemeContext";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app" data-theme={theme}>
      <header className="app-header">
        <h1>Finals Assignment</h1>
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>
        <div className="theme-switcher">
          <button onClick={toggleTheme} className="theme-btn">
            🎨 {themes[theme].name}
          </button>
        </div>
      </header>
      
      <main className="app-main">
        <Routes>
          <Route path="/" element={
            <div className="page">
              <h2>Todo List</h2>
              <div className="page-container">
                <AddTodoForm />
                <TodoList />
              </div>
            </div>
          } />
          <Route path="/about" element={
            <div className="page">
              <h2>About</h2>
              <div className="about-section">
                <h2>Finals Assignment - Todo App</h2>
                <p>This is a modern todo application built with React and TypeScript.</p>
                <ul>
                  <li>Add, edit, delete, and toggle todos</li>
                  <li>Theme switching with multiple color schemes</li>
                  <li>Responsive design for all devices</li>
                  <li>TypeScript for type safety</li>
                </ul>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}
