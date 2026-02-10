import React from 'react';
import { FaLink, FaPalette, FaChartBar, FaCog, FaSignOutAlt } from 'react-icons/fa';
import clsx from 'clsx';

const Sidebar = ({ activeTab, onTabChange, isMobile }) => {
    const menuItems = [
        { id: 'links', label: 'Links', icon: FaLink },
        { id: 'appearance', label: 'Appearance', icon: FaPalette },
        { id: 'analytics', label: 'Analytics', icon: FaChartBar },
        { id: 'settings', label: 'Settings', icon: FaCog },
    ];

    return (
        <aside className={clsx(
            "w-64 bg-white border-r border-gray-200 flex flex-col h-full",
            !isMobile && "h-screen sticky top-0"
        )}>
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Inspler
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={clsx(
                                "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                                isActive
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <FaSignOutAlt size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
