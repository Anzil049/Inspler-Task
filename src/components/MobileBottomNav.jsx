import React from 'react';
import { FaLink, FaEye, FaPalette, FaChartBar } from 'react-icons/fa';
import clsx from 'clsx';

const MobileBottomNav = ({ activeTab, onTabChange }) => {
    const navItems = [
        { id: 'links', label: 'Link', icon: FaLink },
        { id: 'preview', label: 'Preview', icon: FaEye }, // Preview tab is unique to mobile as it shows the "phone" view
        { id: 'appearance', label: 'Design', icon: FaPalette },
        { id: 'analytics', label: 'Analysis', icon: FaChartBar },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 px-6 py-2 flex items-center justify-between md:hidden">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className="flex flex-col items-center space-y-1 p-2 min-w-[60px]"
                    >
                        <div className={clsx(
                            "transition-colors duration-200",
                            isActive ? "text-primary" : "text-gray-400"
                        )}>
                            <Icon size={20} />
                        </div>
                        <span className={clsx(
                            "text-[10px] font-medium transition-colors duration-200",
                            isActive ? "text-primary" : "text-gray-400"
                        )}>
                            {item.label}
                        </span>
                        {isActive && (
                            <div className="w-8 h-1 bg-gray-800 rounded-full mt-1 absolute bottom-0"></div>
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default MobileBottomNav;
