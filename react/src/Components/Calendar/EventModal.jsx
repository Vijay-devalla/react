import React, { useState } from "react";

export default function EventModal({ day, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#ff6b6b");

  const handleSubmit = () => {
    if (!title) return;
    onSave(day, {
      id: Date.now(),
      title,
      color,
    });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Add Event (Day {day})</h3>

        <input
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <div className="actions">
          <button onClick={handleSubmit}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
