import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import MobilePreview from '../components/MobilePreview';
import MobileTopNav from '../components/MobileTopNav';
import MobileBottomNav from '../components/MobileBottomNav';
import { AnimatePresence, motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const DashboardLayout = ({ children, activeTab, onTabChange, profile, links }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const handleTabChange = (tabId) => {
        onTabChange(tabId);
        closeMobileMenu();
    };

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900 relative">
            {/* Mobile Top Nav */}
            <MobileTopNav profile={profile} onMenuClick={toggleMobileMenu} />

            {/* Sidebar - Desktop (Fixed width) */}
            <div className="hidden md:flex">
                <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMobileMenu}
                            className="fixed inset-0 bg-black z-[60] md:hidden"
                        />

                        {/* Sidebar Menu */}
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                            className="fixed top-0 left-0 bottom-0 w-64 bg-white z-[70] shadow-xl md:hidden flex flex-col"
                        >
                            <div className="p-4 flex justify-end">
                                <button onClick={closeMobileMenu} className="text-gray-500 p-2">
                                    <FaTimes size={20} />
                                </button>
                            </div>
                            {/* Reuse Sidebar component or render content directly if Sidebar is not flexible enough */}
                            {/* Assuming Sidebar takes full height, we might need to wrap it or adjust. 
                       Sidebar component has its own layout. Let's see if we can reuse it. 
                       Sidebar expects activeTab and onTabChange. 
                       But Sidebar has 'h-screen' and 'sticky top-0' classes which might conflict if nested differently.
                       The Sidebar component is: <aside className="w-64 ... h-screen sticky ...">
                       If we put it in this fixed div, it should be fine if we override or ignore the sticky part.
                    */}
                            <div className="h-full overflow-y-auto">
                                <Sidebar activeTab={activeTab} onTabChange={handleTabChange} isMobile={true} />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area - Scrollable */}
            <main className="flex-1 p-4 md:p-8 pt-20 pb-24 md:pt-8 md:pb-8 overflow-y-auto h-screen w-full">
                <div className="max-w-3xl mx-auto">
                    {children}
                </div>
            </main>

            {/* Preview Panel - Fixed width on right (hidden on smaller screens) */}
            <div className="hidden xl:flex w-[400px] border-l border-gray-200 bg-white h-screen sticky top-0 flex-col items-center justify-center p-8">
                <MobilePreview profile={profile} links={links} />
            </div>

            {/* Mobile Bottom Nav */}
            <MobileBottomNav activeTab={activeTab} onTabChange={onTabChange} />
        </div>
    );
};

export default DashboardLayout;
