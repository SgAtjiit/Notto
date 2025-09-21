import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Profile = () => {
  const email = localStorage.getItem('email');
  const [uname, setUname] = useState('');
  const [avatar, setAvatar] = useState('');

  const getProfileInfo = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/user/view",
      { email },
      { headers: { "Content-Type": "application/json" } }
    );
    const data = res.data;
    setUname(data.userData.uname);
    setAvatar(data.userData.profilePic || '');
  };

  useEffect(() => {
    getProfileInfo();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-gray-100 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4 text-center">Profile</h2>
        <div className="mb-6">
          {avatar ? (
            <img
              src={avatar}
              alt="Avatar"
              className="w-24 h-24 rounded-full border-4 border-indigo-200 shadow"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-4xl font-bold shadow">
              {uname ? uname[0].toUpperCase() : "U"}
            </div>
          )}
        </div>
        <div className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Username:</span> {uname}
        </div>
        <div className="text-lg text-gray-700">
          <span className="font-semibold">Email:</span> {email}
        </div>
      </div>
    </div>
  );
};

export default Profile