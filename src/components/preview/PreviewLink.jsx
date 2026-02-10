import React from 'react';
import { FaInstagram, FaLinkedin, FaGithub, FaGlobe, FaEllipsisV } from 'react-icons/fa';

const PreviewLink = ({ link }) => {
    if (!link.active) return null;

    // Helper to determine icon based on URL or title
    const getIcon = () => {
        const lowerUrl = link.url.toLowerCase();
        if (lowerUrl.includes('instagram')) return <FaInstagram />;
        if (lowerUrl.includes('linkedin')) return <FaLinkedin />;
        if (lowerUrl.includes('github')) return <FaGithub />;
        return <FaGlobe />;
    };

    return (
        <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full group"
        >
            <div className="bg-black/80 backdrop-blur-sm hover:bg-black/90 border border-white/10 rounded-full px-1.5 py-1.5 flex items-center shadow-lg transition-all hover:scale-[1.02]">

                {/* Left Icon/Image */}
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 overflow-hidden shrink-0">
                    {link.image ? (
                        <img src={link.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-lg">
                            {getIcon()}
                        </div>
                    )}
                </div>

                {/* Text Center */}
                <div className="flex-1 px-3 text-center overflow-hidden">
                    <span className="font-medium text-white text-sm truncate block">{link.title}</span>
                </div>

                {/* Right Action (Dots) */}
                <div className="w-10 flex items-center justify-center text-white/50">
                    <FaEllipsisV size={12} />
                </div>
            </div>
        </a>
    );
};

export default PreviewLink;
