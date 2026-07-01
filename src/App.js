// Main app component

import { useState } from "react";

const notesData = [
  {
    id: 123,
    headline: `The Power of Habits`,
    description: `Habits are small actions that we repeat regularly, and over time they shape our daily lives. Good habits, such as reading, exercising, and managing time effectively, can improve both personal and professional growth. On the other hand, bad habits can reduce productivity and create obstacles to achieving goals. Developing positive habits requires consistency, patience, and self-discipline. Even small improvements made every day can lead to significant long-term success, making habits one of the most powerful tools for personal development.`,
    date: "23 June",
    pinned: true,
  },
  {
    id: 124,
    headline: `Learning Never Ends`,
    description: `Learning is a lifelong journey that helps individuals adapt to new challenges and opportunities. Whether gained through books, experience, or conversations, knowledge expands our understanding of the world and improves decision-making. Continuous learning builds confidence, encourages creativity, and develops valuable skills for both personal and professional success. By staying curious and open to new ideas, people can grow throughout every stage of life and remain prepared for an ever-changing future.`,
    date: "27 June",
    pinned: false,
  },
  {
    id: 125,
    headline: `Time Shapes Success`,
    description: `Time is one of the most valuable resources because it cannot be replaced once it is gone. Managing time wisely allows people to complete tasks efficiently, reduce stress, and achieve their goals without unnecessary pressure. Planning daily activities, setting priorities, and avoiding distractions can significantly improve productivity. Consistent use of time creates better habits, stronger discipline, and a balanced lifestyle that leads to long-term success.`,
    date: "23 Jule",
    pinned: false,
  },
];

const allTabs = ["All Notes", "Pinned Notes"];

export default function App() {
  const [notes, setNotes] = useState(notesData);
  const [newNote, setNewNote] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState(``);
  const [currentTab, setCurrentTab] = useState("All Notes");

  // For Adding Editing feature (For now at least)
  const [currentSelectedNote, setCurrentSelectedNote] = useState(null);
  // Handler Funtions
  function handelNewNote() {
    setTitle("");
    setDescription(``);
    setNewNote(true);
    setCurrentSelectedNote(null);
  }

  function handelBackOption() {
    setNewNote(false);
  }

  function handelAddNewNote(note) {
    setNewNote(false);
    setNotes((notes) => [...notes, note]);
  }

  function handelDeleteItem(id) {
    setNotes((notes) => notes.filter((note) => note.id !== id));
  }
  function handelPinNote(id) {
    setNotes((notes) =>
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note,
      ),
    );
  }
  function handelEditItem(note) {
    setTitle(note.headline);
    setDescription(note.description);
    setCurrentSelectedNote(note);
    setNewNote(true);
  }
  return (
    <div className="app">
      <Sidebar
        handelNewNote={handelNewNote}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />

      {newNote || (
        <Main
          notes={notes}
          handelDeleteItem={handelDeleteItem}
          handelEditItem={handelEditItem}
          currentTab={currentTab}
          handelPinNote={handelPinNote}
        />
      )}

      {newNote && (
        <NewNote
          handelBackOption={handelBackOption}
          handelAddNewNote={handelAddNewNote}
          title={title}
          description={description}
          setTitle={setTitle}
          setDescription={setDescription}
          currentSelectedNote={currentSelectedNote}
          notes={notes}
          setNotes={setNotes}
          setNewNote={setNewNote}
        />
      )}
    </div>
  );
}

function SearchBar({ placeholderText, title, setTitle }) {
  return (
    <div className="search-bar-container flex-center">
      <input
        className="search-bar"
        placeholder={placeholderText}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      ></input>
    </div>
  );
}
function NewNote({
  handelBackOption,
  handelAddNewNote,
  title,
  setTitle,
  description,
  setDescription,
  currentSelectedNote,
  notes,
  setNotes,
  setNewNote,
}) {
  // Handel Save Note

  function handelSaveNote() {
    if (!title || !description) return;

    const isExist = notes.find((curr) => curr.id === currentSelectedNote?.id);

    if (isExist) {
      setNotes((notes) =>
        notes.map((curr) =>
          curr.id === currentSelectedNote?.id
            ? {
                ...isExist,
                headline: title,
                description: description,
              }
            : curr,
        ),
      );
      setNewNote(false);
    } else {
      const id = crypto.randomUUID();

      const newNote = {
        id,
        headline: title,
        description: description,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        pinned: false,
      };
      handelAddNewNote(newNote);
    }
  }

  return (
    <div className="new-note">
      <div className="new-note-actions-container">
        <div className="new-note-actions">
          <i
            className="fa fa-arrow-circle-left go-back-button"
            onClick={handelBackOption}
          ></i>
          <p className="main-field-title">New note</p>
        </div>

        <div className="new-note-buttons">
          <button className="new-note-button-1" onClick={handelBackOption}>
            Cancel
          </button>
          <button className="new-note-button-2" onClick={handelSaveNote}>
            Save Note
          </button>
        </div>
      </div>
      <div>
        <SearchBar
          placeholderText="Title..."
          title={title}
          setTitle={setTitle}
        />
      </div>
      <div className="note-content-container flex-center">
        <textarea
          rows="5"
          cols="40"
          placeholder="Write Something ..."
          className="note-content search-bar"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>
    </div>
  );
}

function Sidebar({ handelNewNote, currentTab, setCurrentTab }) {
  return (
    <div className="sidebar">
      {/* BRANDING */}
      <div className="brand">
        <img src="./logo.png" alt="logo"></img>
        <h2 className="brand-title">NotesSnap</h2>
      </div>
      {/* NEW NOTE BUTTON */}
      <div className="new-note-btn">
        <button onClick={handelNewNote}>+ New Note</button>
      </div>

      {/* DIFFRENT FEATURES */}
      <div className="features flex-center">
        {allTabs.map((currTab) => (
          <FeatureComponent
            tabName={currTab}
            currentTab={currentTab}
            key={currTab}
            setCurrentTab={setCurrentTab}
          >
            {currTab}
          </FeatureComponent>
        ))}
      </div>
    </div>
  );
}

function FeatureComponent({ currentTab, tabName, setCurrentTab, children }) {
  return (
    <div
      className={` feature-component flex-center ${currentTab === tabName ? "selected-tab" : ""} `}
      onClick={() => setCurrentTab(children)}
    >
      <div className="feature-name">{children}</div>
      {/* If I decide */}
      {/* <div className="feature-note-counter"></div> */}
    </div>
  );
}

function Main({
  notes,
  handelDeleteItem,
  handelEditItem,
  currentTab,
  handelPinNote,
}) {
  let noteToBeDisplayed;
  // For all notes
  if (currentTab === "All Notes") noteToBeDisplayed = notes;
  if (currentTab === "Pinned Notes")
    // For Pinned Notes
    noteToBeDisplayed = notes.filter((note) => note.pinned);

  // For Favorites (This is for future purpose )

  return (
    <div className="main-component">
      <SearchBar placeholderText="Search notes ..." />
      <div className="main-field">
        <p className="main-field-title">
          {currentTab} ({noteToBeDisplayed.length})
        </p>
      </div>
      <div className="main">
        {noteToBeDisplayed.map((note) => (
          <NoteItem
            note={note}
            key={note.id}
            handelDeleteItem={handelDeleteItem}
            handelEditItem={handelEditItem}
            handelPinNote={handelPinNote}
          />
        ))}
      </div>
    </div>
  );
}

function NoteItem({ note, handelDeleteItem, handelEditItem, handelPinNote }) {
  return (
    <div className="note">
      <div className="note-wrapper">
        <div className="main-field-title">
          <p>{note.headline}</p>
        </div>
        <div className="note-description-container">
          <p>{note.description}</p>
        </div>
        <div className="note-action-container">
          <div>
            <p>{note.date}</p>
          </div>
          <div className="note-action">
            {/* Pinned Button */}
            <i
              className={`fa-solid fa-thumbtack ${note.pinned ? "pinned-note" : "un-pinned-note"}`}
              onClick={() => handelPinNote(note.id)}
            ></i>
            {/* Edit Button */}
            <i
              className="fa-solid fa-pen"
              onClick={() => handelEditItem(note)}
            ></i>
            {/* Delete Button */}
            <i
              className="fa-solid fa-trash"
              onClick={() => handelDeleteItem(note.id)}
            ></i>
          </div>
        </div>
      </div>
    </div>
  );
}
