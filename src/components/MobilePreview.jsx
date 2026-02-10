import React from 'react';
import PreviewLink from './preview/PreviewLink';
import profileImg from '../assets/Inspler.jpg';

const MobilePreview = ({ profile, links }) => {
    return (
        <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Preview</h3>
            <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20"></div>

                {/* Screen Content */}
                <div className="w-full h-full overflow-y-auto no-scrollbar pt-12 px-4 pb-8 relative text-white">

                    {/* Background Gradient - Red/Orange */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#ff3b30] to-[#ff9500] pointer-events-none z-0"></div>

                    {/* Profile Section */}
                    <div className="flex flex-col items-center mb-8 relative z-10 text-center">
                        <div className="w-24 h-24 rounded-full border-4 border-white/20 shadow-lg overflow-hidden mb-3">
                            <img
                                src={profile.image || profileImg}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="font-bold text-white text-lg drop-shadow-sm">{profile.name || "Inspler"}</h3>
                        <p className="text-xs text-white/80 text-center px-4 line-clamp-2 drop-shadow-sm">
                            {profile.bio || "eCommerce & Digital Marketing"}
                        </p>
                        {/* Social Icons Placeholder */}
                        <div className="flex space-x-3 mt-4 text-white/90">
                            {/* Icons would go here */}
                        </div>
                    </div>

                    {/* Links List */}
                    <div className="space-y-4 relative z-10">
                        {links.map(link => (
                            <PreviewLink key={link.id} link={link} />
                        ))}
                    </div>

                    
                </div>
            </div>
        </div>
    );
};

export default MobilePreview;
