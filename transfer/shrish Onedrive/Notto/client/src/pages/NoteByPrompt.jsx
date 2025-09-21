import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const NoteByPrompt = () => {
  const [prompt, setPrompt] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleSubmit = async () => {
    if (!prompt) {
      alert('Please enter prompt to proceed');
      return;
    }
    try {
      await axios.post(
        "http://localhost:5000/api/note/createNoteByAi",
        { prompt },
        { headers: { "Content-Type": "application/json" } }
      );
      alert('Generated your AI powered note successfully');
      setPrompt('');
      navigate('/savedNotes');
    } catch (error) {
      console.log(error);
      alert('An error occurred at our end');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Generate Note By AI</h3>
        <div className="space-y-5">
          <input
            type="text"
            name="prompt"
            value={prompt}
            onChange={handleChange}
            placeholder="Enter prompt to generate note"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200 bg-gray-50 text-gray-700 font-medium"
          />
          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow"
          >
            Generate Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteByPrompt