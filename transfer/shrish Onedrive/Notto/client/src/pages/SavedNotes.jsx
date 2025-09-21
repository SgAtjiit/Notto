import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Note from '../components/Note';

const SavedNotes = () => {
  const [notes, setNotes] = useState([]);

  const getAllNotes = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/note/getAllNotes",
      { headers: { "Content-Type": "application/json" } }
    );
    setNotes(res.data);
  };

  useEffect(() => {
    getAllNotes();
  }, [notes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex flex-col">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center">Your Saved Notes</h2>
        {notes.length === 0 ? (
          <div className="text-center text-gray-500 mt-16">No notes found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {notes.map((note) => (
              <Note key={note._id || note.title} noteData={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedNotes;