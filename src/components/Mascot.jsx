import { motion } from 'framer-motion'

const MOODS = {
    happy: '😊',
    excited: '🤩',
    thinking: '🤔',
    sad: '😢',
    angry: '😡',
    celebrating: '🥳',
    nervous: '😰',
    love: '😍',
    money: '🤑',
}

export default function Mascot({ type = 'alice', mood = 'happy', speech, large = false, className = '' }) {
    const emoji = type === 'alice' ? '🦊' : '🐻'
    const moodEmoji = MOODS[mood]

    return (
        <motion.div
            className={`mascot ${className}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
            <span className={`mascot-emoji ${large ? 'large' : ''}`}>
                {emoji}
            </span>
            {moodEmoji && (
                <motion.span
                    className="mascot-mood"
                    key={mood}
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                    {moodEmoji}
                </motion.span>
            )}
            {speech && (
                <motion.div
                    className="mascot-speech"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    {speech}
                </motion.div>
            )}
        </motion.div>
    )
}
