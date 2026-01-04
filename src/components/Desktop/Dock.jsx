import React from 'react';
import { motion } from 'framer-motion';
import './Dock.css';

const Dock = ({ apps, openApp, hide }) => {
    return (
        <motion.div
            className="dock-container"
            animate={{
                y: hide ? 80 : 0,
                opacity: hide ? 0.3 : 1,
                filter: hide ? 'blur(4px)' : 'blur(0px)'
            }}
            transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1]
            }}
        >
            <div className="dock">
                {apps.map((app) => (
                    <div
                        key={app.id}
                        className="dock-item"
                        onClick={() => openApp(app.id)}
                        data-label={app.title}
                    >
                        <div className="dock-icon" style={{ background: app.color || '#333' }}>
                            {app.icon}
                        </div>
                        {app.isOpen && <div className="dock-dot" />}
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default Dock;
