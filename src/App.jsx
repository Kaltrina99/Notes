import { useEffect, useState } from 'react'
import Editor from "./components/Editor"
import Sidebar from './components/Sidebar'
import Split from 'react-split';
import {nanoid} from "nanoid"
//react mde  style
import "react-mde/lib/styles/css/react-mde-all.css";

function getStoredNotes() {
  try {
    const storedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    return Array.isArray(storedNotes)
      ? storedNotes.filter(note => note && typeof note.id === "string" && typeof note.body === "string")
      : [];
  } catch (error) {
    console.error("Unable to read notes from local storage.", error);
    return [];
  }
}

export default function App() {
  //lazy state initialization (retrieve notes from local storage)
  const [notes, setNotes] = useState(getStoredNotes);

  // check if notes[0] exists Before getting notes[0].id
  const [curNoteId, setCurNoteId] = useState((notes[0]  && notes[0].id) || "");

//Store note in window local storage

  useEffect(()=>{
    try {
      localStorage.setItem("notes", JSON.stringify(notes));
    } catch (error) {
      console.error("Unable to save notes to local storage.", error);
    }

  },[notes])

  const currentNote = notes.find(note => note.id === curNoteId) || notes[0] || null;

// Move  updated/modified note to the top 
const updateNote =(text)=>{
  if (!currentNote) return;

  setNotes(oldNotes =>{
    const noteToUpdate = oldNotes.find(note => note.id === currentNote.id);
    if (!noteToUpdate) return oldNotes;

    return [
      {...noteToUpdate, body: text},
      ...oldNotes.filter(note => note.id !== currentNote.id)
    ];
  })
}


// Delete note
function deleteNote(noteId){
  const remainingNotes = notes.filter(note => note.id !== noteId);
  setNotes(remainingNotes);
  if (noteId === currentNote?.id) {
    setCurNoteId(remainingNotes[0]?.id || "");
  }
}


  // Create a new note 
  const createNewNote = ()=>{
    const newNote ={
      id: nanoid(),
      body:"# Type your markdown note title here"
    }
    setNotes(prevNotes => [newNote , ...prevNotes]);
    setCurNoteId(newNote.id)
  }


  return (
    <main>
      {notes.length > 0 ? (
        <Split sizes={[25, 75]} direction="horizontal" className="split">
          <Sidebar
            newNote={createNewNote}
            currentNote={currentNote}
            setCurNoteId={setCurNoteId}
            notes={notes}
            deleteNote={deleteNote}
          />
          {currentNote && <Editor currentNote={currentNote} updateNote={updateNote} />}
        </Split>
      ) : (
        <div className="no-notes">
          <h1>You have no notes</h1>
          <button className="first-note" onClick={createNewNote}>
            Create one now
          </button>
        </div>
      )}
    </main>
  )
}
