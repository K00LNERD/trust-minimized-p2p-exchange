import { motion } from 'framer-motion'

export default function Vault({ amount = 0, glowing = false, label = 'Smart Contract Vault' }) {
    return (
        <div className="vault-container">
            <motion.div
                className="vault"
                animate={glowing ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <div className={`vault-body ${glowing ? 'glowing' : ''}`}>
                    <div className="vault-door">
                        {glowing ? '🔓' : '🔒'}
                    </div>
                </div>
            </motion.div>
            <div className="vault-label">{label}</div>
            {amount > 0 && (
                <motion.div
                    className="vault-amount"
                    key={amount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                >
                    🪙 {amount} USDT
                </motion.div>
            )}
        </div>
    )
}
