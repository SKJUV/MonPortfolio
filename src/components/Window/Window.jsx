import React, { useRef, useState, useEffect } from 'react';
import { motion, useDragControls } from 'framer-motion';
import './Window.css';

const Window = ({ app, onClose, onMinimize, onToggleMaximize, isMaximized, isFocused, onFocus }) => {
    const dragControls = useDragControls();

    return (
        <motion.div
            className={`window ${isFocused ? 'focused' : ''} ${isMaximized ? 'maximized' : ''}`}
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{
                scale: 1,
                opacity: 1,
                y: 0,
                x: 0,
                width: isMaximized ? "100vw" : 600,
                height: isMaximized ? "calc(100vh - 33px)" : 450, // TopBar is 33px
                top: isMaximized ? "33px" : "auto",
                left: isMaximized ? "0" : "auto",
                borderRadius: isMaximized ? 0 : 16,
                transition: { type: "spring", stiffness: 300, damping: 30 }
            }}
            exit={{
                scale: 0.9,
                opacity: 0,
                transition: { duration: 0.2 }
            }}
            style={{
                zIndex: isFocused ? 100 : 10,
                position: isMaximized ? 'fixed' : 'absolute',
            }}
            onPointerDown={() => onFocus(app.id)}

            drag={!isMaximized}
            dragListener={false}
            dragControls={dragControls}
            dragMomentum={false}
            dragElastic={0}
            dragConstraints={{ left: 0, top: 0, right: window.innerWidth - 100, bottom: window.innerHeight - 100 }}
        >
            <div
                className="window-title-bar"
                onPointerDown={(e) => {
                    if (!isMaximized) dragControls.start(e);
                }}
                onDoubleClick={() => onToggleMaximize(app.id)}
            >
                <div className="window-controls">
                    <div className="control red" onClick={(e) => { e.stopPropagation(); onClose(app.id); }} />
                    <div className="control yellow" onClick={(e) => { e.stopPropagation(); onMinimize(app.id); }} />
                    <div className="control green" onClick={(e) => { e.stopPropagation(); onToggleMaximize(app.id); }} />
                </div>
                <div className="window-title">
                    {app.title}
                </div>
            </div>
            <div className="window-content">
                {app.component}
            </div>
        </motion.div>
    );
};

export default Window;
