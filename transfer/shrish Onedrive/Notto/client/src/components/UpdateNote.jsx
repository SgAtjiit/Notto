import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios  from 'axios';
const UpdateNote = () => {
  const location = useLocation();
  const {note} = location.state;
  const navigate = useNavigate();
  const id = note._id;
  const [formData,setFormData] = useState({title:'',note:''});

  const handleChange = (e)=>{
    const {name,value} = e.target;
    setFormData({...formData,[name]:value})
  }
  const handleSubmit = async()=>{
    const title = formData.title;
    const note = formData.note;
    if(!title||!note){
      alert('Please enter all your details');
      return;
    }
     const res = await axios.post(
        "http://localhost:5000/api/note/update",
        {id:id,title:title,note:note},
        { headers: { "Content-Type": "application/json" } }
      );
      alert('Note updated successfully!')
      navigate('/savedNotes')
  }
  useEffect(()=>{
    const t = note.title;
    const n = note.note;
    setFormData({title:t,note:n});
  },[note])
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Update Note</h3>
        <div className="space-y-5">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter title here"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200 bg-gray-50 text-gray-700 font-medium"
          />
          <textarea
            name="note"
            value={formData.note}
            onChange={handleChange}
            placeholder="Enter your Note here"
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200 bg-gray-50 text-gray-700 font-medium resize-none"
          />
          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  )
}

export default UpdateNote
