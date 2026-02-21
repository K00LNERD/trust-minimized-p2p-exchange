import { motion } from 'framer-motion'
import Mascot from './Mascot'

export default function Landing({ onStartGame, onViewScenarios }) {
    return (
        <div className="landing page-container">
            {/* Background orbs */}
            <div className="landing-orb landing-orb-1" />
            <div className="landing-orb landing-orb-2" />
            <div className="landing-orb landing-orb-3" />

            <div className="landing-content">
                {/* Badge */}
                <motion.div
                    className="landing-badge"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    🎮 Interactive Learning Experience
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Interactive Demo for
                    <br />
                    <span className="gradient-text" style={{ fontSize: '0.7em' }}>
                        "A Decentralized, Trust-Minimized
                    </span>
                    <br />
                    <span className="gradient-warm" style={{ fontSize: '0.7em' }}>
                        Peer-to-Peer Crypto–Fiat Exchange"
                    </span>
                </motion.h1>

                <motion.p
                    style={{
                        color: 'var(--text-secondary)',
                        fontSize: '1rem',
                        marginBottom: '0.5rem',
                        fontWeight: 500,
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    written by — <strong style={{ color: 'var(--primary-light)' }}>Srijan Varma</strong>
                </motion.p>

                <motion.h2
                    style={{
                        fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                        fontWeight: 700,
                        color: 'var(--accent-yellow)',
                        textShadow: '0 0 20px rgba(251,191,36,0.3)',
                        marginBottom: '1.5rem',
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                >
                    🧠 Learn Game Theory with a Game! 🎮
                </motion.h2>

                {/* Description */}
                <motion.p
                    className="landing-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Join Alice the Fox and Bob the Bear on an adventure to learn how people
                    can safely trade crypto for real money — without trusting strangers! 🚀
                </motion.p>

                {/* Mascots */}
                <motion.div
                    className="landing-mascots"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
                >
                    <div className="landing-mascot-wrapper">
                        <Mascot type="alice" mood="excited" large />
                        <span className="mascot-name-tag" style={{ color: '#f97316' }}>
                            🦊 Alice · Crypto Seller
                        </span>
                    </div>

                    <motion.span
                        className="landing-vs"
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        ⚡ SWAP ⚡
                    </motion.span>

                    <div className="landing-mascot-wrapper">
                        <Mascot type="bob" mood="money" large />
                        <span className="mascot-name-tag" style={{ color: '#06b6d4' }}>
                            🐻 Bob · Fiat Buyer
                        </span>
                    </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    className="action-buttons"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <motion.button
                        className="btn btn-primary btn-lg"
                        onClick={onStartGame}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🎮 Start the Adventure!
                    </motion.button>
                    <motion.button
                        className="btn btn-outline btn-lg"
                        onClick={onViewScenarios}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🧪 What If Someone Cheats?
                    </motion.button>
                </motion.div>

                {/* Feature cards */}
                <motion.div
                    className="landing-features"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                >
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <div className="feature-label">No Middleman</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <div className="feature-label">Game Theory</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🛡️</div>
                        <div className="feature-label">Cheat-Proof</div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
