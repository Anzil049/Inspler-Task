import React from 'react';
import { Reorder } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';
import LinkCard from './LinkCard';

const LinkManager = ({ links, setLinks }) => {

    const addLink = () => {
        const newLink = {
            id: Date.now().toString(),
            title: "",
            url: "",
            active: true,
            image: null
        };
        setLinks([newLink, ...links]);
    };

    const updateLink = (updatedLink) => {
        setLinks(links.map(l => l.id === updatedLink.id ? updatedLink : l));
    };

    const deleteLink = (id) => {
        setLinks(links.filter(l => l.id !== id));
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Actions Bar */}
            <div className="flex items-center space-x-4 mb-6">
                <button
                    onClick={addLink}
                    className="flex-1 bg-primary text-white font-semibold py-3 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
                >
                    <FaPlus />
                    <span>Add Link</span>
                </button>
                <button className="px-6 py-3 border border-gray-200 rounded-full font-medium text-gray-600 hover:bg-gray-50">
                    Add Collection
                </button>
            </div>

            {/* Links List with Drag & Drop */}
            <Reorder.Group axis="y" values={links} onReorder={setLinks} className="space-y-4">
                {links.map((link) => (
                    <LinkCard
                        key={link.id}
                        link={link}
                        onUpdate={updateLink}
                        onDelete={deleteLink}
                    />
                ))}
            </Reorder.Group>

            {links.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <p className="text-gray-400">You don't have any links yet. Click "Add Link" to get started.</p>
                </div>
            )}
        </div>
    );
};

export default LinkManager;
