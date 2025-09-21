import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom';

const Card = () => {
    const [formData, setFormData] = useState({ title: "", note: "" });
    const [image, setImage] = useState(null);  // 👈 new state for image
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setImage(e.target.files[0]); // 👈 store selected file
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.note) {
            alert('Please fill all fields');
            return;
        }

        // 👇 use FormData to send text + image together
        const data = new FormData();
        data.append("title", formData.title);
        data.append("note", formData.note);
        if (image) data.append("image", image);

        try {
            const res = await axios.post(
                "http://localhost:5000/api/note/createNote",  // 👈 make sure this matches backend route
                data,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            console.log(res.data);
            alert('Note saved successfully');
            setFormData({ title: "", note: "" });
            setImage(null);
            navigate('/savedNotes');
        } catch (err) {
            console.error(err);
            alert("Error saving note");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create a Note</h3>
                <div className="space-y-5">
                    <input
                        type='text'
                        name='title'
                        value={formData.title}
                        onChange={handleChange}
                        placeholder='Enter title here'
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
                    
                    {/* 👇 new file input */}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-medium"
                    />

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 shadow"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;
