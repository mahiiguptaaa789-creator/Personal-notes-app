import { useEffect, useState } from "react";

import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "../services/api";

import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Fetch notes from backend
  const loadNotes = async () => {
    try {
      setError("");

      const data = await getNotes();

      setNotes(Array.isArray(data) ? data : data.notes || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  // Add new note
  const handleAddNote = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await createNote({
        title,
        content,
        subject,
      });

      setTitle("");
      setContent("");
      setSubject("");

      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete note
  const handleDelete = async (id) => {
    setError("");

    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  };

  // Edit note
  const handleEdit = async (note) => {
    const newTitle = prompt("Enter new title", note.title);

    if (newTitle === null) return;

    const newContent = prompt("Enter new content", note.content);

    if (newContent === null) return;

    try {
      await updateNote(note._id, {
        title: newTitle,
        content: newContent,
        subject: note.subject,
      });

      await loadNotes();
    } catch (err) {
      setError(err.message);
    }
  };

  // Search notes by title, content or subject
  const filteredNotes = notes.filter((note) =>
    `${note.title || ""} ${note.content || ""} ${note.subject || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Personal Notes</h1>

        <button onClick={onLogout}>
          Logout
        </button>
      </header>

      <h2>My Notes</h2>

      {/* Search */}
      <input
        type="text"
        className="search-input"
        placeholder="Search your notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Note Form */}
      <form
        className="note-form"
        onSubmit={handleAddNote}
      >
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit">
          Add Note
        </button>
      </form>

      {/* Error message */}
      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {/* Notes list */}
      <div className="notes-list">
        {filteredNotes.length === 0 ? (
          <p>
            {search
              ? "No matching notes found."
              : "No notes yet. Add your first note!"}
          </p>
        ) : (
          filteredNotes.map((note) => (
            <div
              className="note-card"
              key={note._id}
            >
              <h3>{note.title}</h3>

              <p className="note-subject">
                {note.subject}
              </p>

              <p>{note.content}</p>

              <button onClick={() => handleEdit(note)}>
                Edit
              </button>

              <button onClick={() => handleDelete(note._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;