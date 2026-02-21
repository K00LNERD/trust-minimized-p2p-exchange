import { useMemo } from 'react'
import { motion } from 'framer-motion'

/*
 * Direction types:
 *  - 'to-vault'     → crypto coins fly from both sides into vault center
 *  - 'from-vault'   → crypto coins fly from vault out to both sides
 *  - 'bob-to-alice'  → fiat bills arc AROUND the vault (off-chain bank transfer)
 */

function CryptoCoin({ index, total, direction }) {
    const isFromVault = direction === 'from-vault'
    const offset = (index - Math.floor(total / 2)) * 30
    const delay = index * 0.08
    const goLeft = index < total / 2

    const startX = isFromVault ? 0 : (goLeft ? -350 : 350)
    const startY = isFromVault ? 0 : offset
    const endX = isFromVault ? (goLeft ? -350 : 350) : 0
    const endY = isFromVault ? offset : 0

    return (
        <motion.div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                fontSize: '1.8rem',
                zIndex: 1000,
                filter: 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.7))',
            }}
            initial={{ x: startX, y: startY, scale: 0, opacity: 0 }}
            animate={{
                x: endX,
                y: endY,
                scale: [0, 1.4, 1],
                opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 1.1, delay, ease: 'easeInOut' }}
        >
            🪙
        </motion.div>
    )
}

function FiatBill({ index, total }) {
    // Fiat bills arc AROUND the vault (above it) from right (Bob) to left (Alice)
    // This visually shows it's off-chain / outside the smart contract
    const delay = index * 0.1
    const yOffset = (index - Math.floor(total / 2)) * 15

    // Curved path: start right, arc high above center, land left
    const arcHeight = -180 - Math.abs(yOffset)

    return (
        <motion.div
            style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                fontSize: '1.6rem',
                zIndex: 1000,
                filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.6))',
            }}
            initial={{ x: 350, y: yOffset + 20, scale: 0, opacity: 0, rotate: 0 }}
            animate={{
                x: [-350],
                y: [yOffset + 20, arcHeight, yOffset + 20],
                scale: [0, 1.2, 1.2, 1],
                opacity: [0, 1, 1, 0],
                rotate: [0, -15, 10, -5, 0],
            }}
            transition={{
                duration: 1.6,
                delay,
                ease: 'easeInOut',
                y: { duration: 1.6, delay, ease: 'easeInOut' },
            }}
        >
            💵
        </motion.div>
    )
}

function OffChainLabel() {
    return (
        <motion.div
            style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% - 140px)',
                transform: 'translateX(-50%)',
                zIndex: 1001,
                padding: '0.35rem 1rem',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#34d399',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2, ease: 'easeInOut' }}
        >
            🏦 Off-Chain Bank Transfer — Not via Smart Contract!
        </motion.div>
    )
}

// Dashed arc path to show the off-chain route visually
function ArcPath() {
    return (
        <motion.svg
            style={{
                position: 'absolute',
                left: 'calc(50% - 200px)',
                top: 'calc(50% - 160px)',
                width: 400,
                height: 120,
                zIndex: 998,
                pointerEvents: 'none',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0.5, 0] }}
            transition={{ duration: 2 }}
        >
            <motion.path
                d="M 380 110 Q 200 -20 20 110"
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
                strokeDasharray="8 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
        </motion.svg>
    )
}

export default function FlyingCoins({ direction = 'to-vault' }) {
    const isFiat = direction === 'bob-to-alice'
    const count = isFiat ? 6 : 8

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 999,
        }}>
            {isFiat && <ArcPath />}
            {isFiat && <OffChainLabel />}
            {Array.from({ length: count }, (_, i) =>
                isFiat ? (
                    <FiatBill key={i} index={i} total={count} />
                ) : (
                    <CryptoCoin key={i} index={i} total={count} direction={direction} />
                )
            )}
        </div>
    )
}
