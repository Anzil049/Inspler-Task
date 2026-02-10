import React from 'react';
import { FaShareAlt, FaEye } from 'react-icons/fa';
import profileHeadImg from '../assets/Inspler.jpg';

const ProfileHeader = ({ profile }) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary p-1">
                        <div className="w-full h-full rounded-full bg-white p-0.5">
                            <img
                                src={profile.image || profileHeadImg}
                                alt="Profile"
                                className="w-full h-full rounded-full object-cover"
                            />
                        </div>
                    </div>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{profile.name || "Inspler"}</h2>
                    <p className="text-sm text-gray-500">{profile.bio || "eCommerce & Digital Marketing"}</p>
                    <div className="flex items-center space-x-2 mt-2 text-xs text-gray-400">
                        <span className="truncate max-w-[200px]">{window.location.origin}/{profile.username || "inspler"}</span>
                        <button className="text-gray-400 hover:text-gray-600">
                            <FaShareAlt />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none py-2.5 px-6 border border-gray-200 rounded-full text-gray-600 font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                    <FaEye size={16} />
                    <span>View Public</span>
                </button>
                <button className="flex-1 md:flex-none py-2.5 px-6 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center space-x-2">
                    <FaShareAlt size={16} />
                    <span>Share Link</span>
                </button>
            </div>
        </div>
    );
};

export default ProfileHeader;
