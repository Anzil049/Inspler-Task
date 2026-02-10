import React, { useRef } from 'react';
import { FaGripLines, FaTrash, FaImage, FaPencilAlt, FaLink } from 'react-icons/fa';
import { useDragControls, Reorder } from 'framer-motion';

const LinkCard = ({ link, onUpdate, onDelete }) => {
    const controls = useDragControls();
    const fileInputRef = useRef(null);

    const handleToggle = () => {
        onUpdate({ ...link, active: !link.active });
    };

    const handleTitleChange = (e) => {
        onUpdate({ ...link, title: e.target.value });
    };

    const handleUrlChange = (e) => {
        onUpdate({ ...link, url: e.target.value });
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            onUpdate({ ...link, image: imageUrl });
        }
    };

    return (
        <Reorder.Item
            value={link}
            dragListener={false}
            dragControls={controls}
            className="mb-4 relative list-none"
        >
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-all select-none p-4">
                <div className="flex items-start gap-3">
                    {/* Drag Handle - Column 1 */}
                    <div
                        className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 pt-3 touch-none flex-shrink-0"
                        onPointerDown={(e) => controls.start(e)}
                    >
                        <FaGripLines size={20} />
                    </div>

                    {/* Content - Column 2 */}
                    <div className="flex-1 space-y-3">
                        {/* Title Input */}
                        <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 hover:border-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-colors">
                            <FaPencilAlt className="text-gray-400 mr-3 text-sm flex-shrink-0" />
                            <input
                                type="text"
                                value={link.title}
                                onChange={handleTitleChange}
                                placeholder="Link Title"
                                className="w-full font-medium text-gray-800 placeholder-gray-400 border-none p-0 focus:ring-0 text-sm bg-transparent outline-none"
                            />
                        </div>

                        {/* URL Input */}
                        <div className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 hover:border-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-colors">
                            <FaLink className="text-gray-400 mr-3 text-sm flex-shrink-0" />
                            <input
                                type="text"
                                value={link.url}
                                onChange={handleUrlChange}
                                placeholder="https://example.com"
                                className="w-full text-xs text-gray-500 placeholder-gray-300 border-none p-0 focus:ring-0 bg-transparent outline-none"
                            />
                        </div>

                        {/* Toggle Switch */}
                        <div className="pt-1">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={link.active}
                                    onChange={handleToggle}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>

                    {/* Image Upload & Delete - Column 3 */}
                    <div className="flex flex-col items-center gap-3 flex-shrink-0">
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            className="hidden"
                            accept="image/*"
                        />
                        <div
                            onClick={handleImageClick}
                            className="w-16 h-16 rounded-xl bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-gray-400 transition-all overflow-hidden group relative"
                            title="Upload Thumbnail"
                        >
                            {link.image ? (
                                <>
                                    <img src={link.image} alt="Thumbnail" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white text-[10px] font-medium">Change</span>
                                    </div>
                                </>
                            ) : (
                                <FaImage className="text-gray-300 text-xl group-hover:text-gray-400 transition-colors" />
                            )}
                        </div>

                        <button
                            onClick={() => onDelete(link.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg"
                            title="Delete link"
                        >
                            <FaTrash size={14} />
                        </button>
                    </div>
                </div>
            </div>
        </Reorder.Item>
    );
};

export default LinkCard;
