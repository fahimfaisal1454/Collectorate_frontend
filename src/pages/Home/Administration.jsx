import React from 'react';
import Person from '../../assets/images/person.PNG'
import AxiosInstance from '../../components/AxiosInstance';
import { useState, useEffect } from 'react';



export default function Administration() {

  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    try {
      const response = await AxiosInstance.get('committee-members/');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching committee members:', error);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);


  return (
    <div id="administration" className="py-4 bg-[#fff9e5]">

      {/* Section Header */}
      <div className="bg-[#0A1A43] text-white text-center py-2">
        <h2 className="text-5xl font-bold md:text-3xl">পরিচালনা পর্ষদ</h2>
        <p className="text-sm text-yellow-400">নিবেদিতপ্রাণ নেতৃবৃন্দ</p>
      </div>

      {/* Members Grid */}
      <div className="grid max-w-6xl gap-4 px-2 py-3 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {members.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-2 text-center bg-white border border-gray-100 rounded shadow hover:shadow-md transition"
          >
            <img
              src={member?.photo || '../images/person.PNG'} // Fallback image
              alt={member.full_name}
              className="rounded-full w-12 h-12 md:w-16 md:h-16 object-cover mb-1 border border-[#0a3b68]"
            />
            <h3 className="text-[#0a3b68] text-base md:text-lg font-semibold">{member.full_name}</h3>
            <p className="text-xs md:text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
