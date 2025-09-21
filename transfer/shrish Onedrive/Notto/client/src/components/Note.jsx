import React from 'react'
import axios  from 'axios';
import { useNavigate } from 'react-router-dom';
const Note = ({ noteData }) => {
  const {title, note } = noteData;
  const navigate = useNavigate();
  const handleSubmit = async()=>{
    // console.log(noteData._id);
     const res = await axios.post(
        "http://localhost:5000/api/note/delete",
        { id: noteData._id },
        { headers: { "Content-Type": "application/json" } }
      );
      // console.log(res.data)
      alert('Note deleted Succesfully')
      navigate('/savedNotes')

  }
  const openUpdateWindow = ()=>{
    navigate('/updateNote',{
      state:{
        note:noteData
      }
    })
  }
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 max-w-lg mx-auto border border-gray-100 hover:shadow-lg transition duration-200">
  <h3 className="text-xl font-bold text-indigo-700 mb-2">{title}</h3>
  <div className="mb-4 max-h-48 overflow-y-auto pr-2">
    <p className="text-gray-700 text-base">{note}</p>
  </div>
  <div className="flex space-x-4">
    <button
      onClick={handleSubmit}
      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
    >
      Delete
    </button>
    <button
      onClick={openUpdateWindow}
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      Update
    </button>
  </div>
</div>
  )
}

export default Note