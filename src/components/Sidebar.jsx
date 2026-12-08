import { useState } from "react";

export default function Sidebar({newNote, notes, currentNote, setCurNoteId, deleteNote}) {
    const [numberOfItemsShown, setNumberOfItemsShown] = useState(7);
    const visibleNotes = notes.slice(0, numberOfItemsShown);

    const showMore = () => {
        setNumberOfItemsShown(count => Math.min(count + 5, notes.length));
    };

    return (
        <aside className="sidebar pane" aria-label="Notes">
            <div className="sidebar__header">
                <button className="sidebar__new-note" onClick={newNote}>+ New Note</button>
            </div>
            <div className="note-list">
                {visibleNotes.map(note => {
                    const title = note.body.split("\n")[0].trim() || "Untitled note";
                    const isSelected = note.id === currentNote?.id;

                    return (
                        <div className={`title ${isSelected ? "selected-note" : ""}`} key={note.id}>
                            <button
                                type="button"
                                className="title-select"
                                aria-pressed={isSelected}
                                onClick={() => setCurNoteId(note.id)}
                            >
                                <span className="text-snippet">{title}</span>
                            </button>
                            <button
                                type="button"
                                className="delete-btn"
                                aria-label={`Delete ${title}`}
                                onClick={() => deleteNote(note.id)}
                            >
                                <i className="gg-trash trash-icon" aria-hidden="true"></i>
                            </button>
                        </div>
                    );
                })}
            </div>
            {visibleNotes.length < notes.length && (
                <button className="show-more" onClick={showMore}>Show more</button>
            )}
        </aside>
    );
}
