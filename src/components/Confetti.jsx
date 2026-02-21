import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function ConfettiPiece({ index }) {
    const style = useMemo(() => {
        const colors = ['#7c3aed', '#06b6d4', '#ec4899', '#f97316', '#10b981', '#fbbf24', '#ef4444']
        const shapes = ['🎉', '🎊', '⭐', '✨', '💎', '🪙', '🥳']
        const isEmoji = Math.random() > 0.5

        return {
            left: `${Math.random() * 100}%`,
            color: colors[index % colors.length],
            emoji: shapes[index % shapes.length],
            isEmoji,
            delay: Math.random() * 2,
            duration: Math.random() * 2 + 2,
            size: Math.random() * 12 + 6,
            rotation: Math.random() * 720 - 360,
            xDrift: Math.random() * 200 - 100,
        }
    }, [index])

    return (
        <motion.div
            style={{
                position: 'absolute',
                left: style.left,
                top: -20,
                fontSize: style.isEmoji ? `${style.size * 2}px` : `${style.size}px`,
                zIndex: 10000,
            }}
            initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
            animate={{
                y: window.innerHeight + 50,
                x: style.xDrift,
                rotate: style.rotation,
                opacity: [1, 1, 0],
            }}
            transition={{
                duration: style.duration,
                delay: style.delay,
                ease: 'easeIn',
            }}
        >
            {style.isEmoji ? (
                style.emoji
            ) : (
                <div
                    style={{
                        width: style.size,
                        height: style.size * 0.6,
                        background: style.color,
                        borderRadius: 2,
                    }}
                />
            )}
        </motion.div>
    )
}

export default function Confetti() {
    return (
        <div className="confetti-overlay">
            {Array.from({ length: 60 }, (_, i) => (
                <ConfettiPiece key={i} index={i} />
            ))}
        </div>
    )
}
