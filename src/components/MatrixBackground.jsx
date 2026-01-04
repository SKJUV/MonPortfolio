import React, { useEffect, useRef } from 'react';

const MatrixBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const cols = Math.floor(width / 20) + 1;
        const ypos = Array(cols).fill(0);

        // Neon colors array
        const colors = ['#0f0', '#0ff', '#f0f', '#ff0', '#bd00ff'];

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, width, height);

        const matrix = () => {
            ctx.fillStyle = '#0001'; // Fade effect
            ctx.fillRect(0, 0, width, height);

            ctx.font = '15pt monospace';

            ypos.forEach((y, ind) => {
                const text = String.fromCharCode(Math.random() * 128);
                const x = ind * 20;

                // Random color for each column or character
                ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

                ctx.fillText(text, x, y);

                if (y > 100 + Math.random() * 10000) ypos[ind] = 0;
                else ypos[ind] = y + 20;
            });
        };

        const interval = setInterval(matrix, 50);

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: -1,
                width: '100%',
                height: '100%',
                opacity: 0.8
            }}
        />
    );
};

export default MatrixBackground;
