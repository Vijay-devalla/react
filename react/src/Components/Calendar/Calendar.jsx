import React, { useState, useEffect } from "react";
import EventModal from "./EventModal";
import "./Calendar.css";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events")) || {}
  );

  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dateKey = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
      2,
      "0"
    )}`;

  const addEvent = (day, event) => {
    const key = dateKey(day);
    setEvents({
      ...events,
      [key]: [...(events[key] || []), event],
    });
  };

  const deleteEvent = (day, id) => {
    const key = dateKey(day);
    setEvents({
      ...events,
      [key]: events[key].filter((e) => e.id !== id),
    });
  };

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(<div className="cell muted" key={`empty-${i}`} />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = dateKey(day);
    cells.push(
      <div
        className={`cell ${
          events[key]?.length ? "highlight" : ""
        }`}
        key={day}
        onClick={() => setSelectedDate(day)}
      >
        <span className="date">{day}</span>

        {events[key]?.map((e) => (
          <div
            key={e.id}
            className="event"
            style={{ background: e.color }}
          >
            {e.title}
            <span onClick={(ev) => {
              ev.stopPropagation();
              deleteEvent(day, e.id);
            }}>✕</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="calendar">
        <div className="calendar-header">
          <h2>
            {currentDate.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </h2>
          <button onClick={() => setCurrentDate(new Date())}>Today</button>
        </div>

        <div className="day-names">
          {days.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid">{cells}</div>
      </div>

      {selectedDate && (
        <EventModal
          day={selectedDate}
          onClose={() => setSelectedDate(null)}
          onSave={addEvent}
        />
      )}
    </>
  );
}
