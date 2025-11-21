import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        // Track mouse position
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        // Detect when hovering over interactive elements
        const handleMouseOver = (e) => {
            const target = e.target;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('button') ||
                target.closest('a') ||
                target.style.cursor === 'pointer'
            ) {
                setIsHovering(true);
            }
        };

        const handleMouseOut = (e) => {
            const target = e.target;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('button') ||
                target.closest('a') ||
                target.style.cursor === 'pointer'
            ) {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
        };
    }, []);

    return (
        <>
            {/* Outer ring */}
            <motion.div
                className="custom-cursor-ring"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isHovering ? 1.5 : 1,
                    rotate: isHovering ? 90 : 0,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 28,
                    mass: 0.5,
                }}
                style={{
                    position: 'fixed',
                    width: '40px',
                    height: '40px',
                    border: '3px solid #FF4655',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    backgroundColor: 'rgba(255, 70, 85, 0.1)',
                    boxShadow: '0 0 20px rgba(255, 70, 85, 0.5), inset 0 0 20px rgba(255, 70, 85, 0.2)',
                }}
            >
                {/* Crosshair lines */}
                <motion.div
                    animate={{
                        opacity: isHovering ? 0 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '100%',
                        height: '100%',
                    }}
                >
                    {/* Horizontal line */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '0',
                            width: '100%',
                            height: '2px',
                            background: '#FF4655',
                            transform: 'translateY(-50%)',
                        }}
                    />
                    {/* Vertical line */}
                    <div
                        style={{
                            position: 'absolute',
                            left: '50%',
                            top: '0',
                            width: '2px',
                            height: '100%',
                            background: '#FF4655',
                            transform: 'translateX(-50%)',
                        }}
                    />
                </motion.div>
            </motion.div>

            {/* Center dot */}
            <motion.div
                className="custom-cursor-dot"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                    scale: isHovering ? 0 : 1,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 1000,
                    damping: 35,
                }}
                style={{
                    position: 'fixed',
                    width: '8px',
                    height: '8px',
                    background: '#FF4655',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    boxShadow: '0 0 15px rgba(255, 70, 85, 0.8)',
                }}
            />
        </>
    );
};

export default CustomCursor;
