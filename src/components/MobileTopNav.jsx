import React from 'react';
import { FaBars, FaBell, FaSearch } from 'react-icons/fa';
import profileImg from '../assets/Inspler.jpg';

const MobileTopNav = ({ profile, onMenuClick }) => {
    return (
        <div className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-3 flex items-center justify-between border-b border-gray-100 md:hidden">
            <button onClick={onMenuClick} className="text-gray-600 p-2 -ml-2">
                <FaBars size={20} />
            </button>

            <div className="flex items-center space-x-3">
                <button className="text-gray-600 p-2 relative">
                    <FaBell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <button className="text-gray-600 p-2">
                    <FaSearch size={18} />
                </button>
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-secondary p-0.5">
                    <img
                        src={profile.image || profileImg}
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default MobileTopNav;
