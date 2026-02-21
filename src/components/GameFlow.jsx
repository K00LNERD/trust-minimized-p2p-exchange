import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Vault from './Vault'
import ProgressBar from './ProgressBar'
import FlyingCoins from './FlyingCoins'
import Confetti from './Confetti'

const TRADE_AMOUNT = 100

// Balance state for each stage
function getBalances(step) {
    switch (step) {
        case 0: // Match
            return {
                alice: { crypto: TRADE_AMOUNT, fiat: 0, deposit: 0 },
                bob: { crypto: 0, fiat: TRADE_AMOUNT, deposit: 0 },
                vault: 0,
                aliceNet: 0,
                bobNet: 0,
            }
        case 1: // Deposited collateral
            return {
                alice: { crypto: 0, fiat: 0, deposit: 0 },
                bob: { crypto: 0, fiat: TRADE_AMOUNT, deposit: 0 },
                vault: 300,
                aliceNet: -200,
                bobNet: -100,
            }
        case 2: // Bob sent fiat
            return {
                alice: { crypto: 0, fiat: TRADE_AMOUNT, deposit: 0 },
                bob: { crypto: 0, fiat: 0, deposit: 0 },
                vault: 300,
                aliceNet: -100,
                bobNet: -200,
            }
        case 3: // Alice confirms
            return {
                alice: { crypto: 0, fiat: TRADE_AMOUNT, deposit: 0 },
                bob: { crypto: 0, fiat: 0, deposit: 0 },
                vault: 300,
                aliceNet: -100,
                bobNet: -200,
            }
        case 4: // Settled
            return {
                alice: { crypto: 0, fiat: TRADE_AMOUNT, deposit: TRADE_AMOUNT },
                bob: { crypto: TRADE_AMOUNT, fiat: 0, deposit: TRADE_AMOUNT },
                vault: 0,
                aliceNet: 0,
                bobNet: 0,
            }
        default:
            return getBalances(0)
    }
}

function NetBadge({ value, label }) {
    const isPositive = value > 0
    const isNegative = value < 0
    const isZero = value === 0
    return (
        <div className="net-balance-item">
            <span className="net-balance-label">{label}</span>
            <span className={`net-balance-value ${isPositive ? 'balance-positive' : isNegative ? 'balance-negative' : 'balance-neutral'}`}>
                {isZero ? '±$0' : isPositive ? `+$${value}` : `-$${Math.abs(value)}`}
            </span>
        </div>
    )
}

export default function GameFlow({ onBack, onViewScenarios }) {
    const [step, setStep] = useState(0)
    const [animating, setAnimating] = useState(false)
    const [showCoins, setShowCoins] = useState(false)
    const [coinDirection, setCoinDirection] = useState('to-vault')
    const [showConfetti, setShowConfetti] = useState(false)

    const balances = getBalances(step)

    const triggerCoins = useCallback((direction) => {
        setCoinDirection(direction)
        setShowCoins(true)
        setTimeout(() => setShowCoins(false), 1500)
    }, [])

    const nextStep = useCallback(() => {
        if (animating || step >= 4) return
        setAnimating(true)

        // Trigger appropriate animation
        if (step === 0) {
            triggerCoins('to-vault')
        } else if (step === 1) {
            triggerCoins('bob-to-alice')
        } else if (step === 2) {
            triggerCoins('to-vault') // Confirming
        } else if (step === 3) {
            triggerCoins('from-vault')
            setTimeout(() => setShowConfetti(true), 800)
            setTimeout(() => setShowConfetti(false), 5000)
        }

        setTimeout(() => {
            setStep(s => s + 1)
            setAnimating(false)
        }, 1200)
    }, [step, animating, triggerCoins])

    const resetGame = () => {
        setStep(0)
        setShowConfetti(false)
    }

    // Stage content
    const stages = [
        {
            title: '🤝 Step 1: Meet & Match!',
            description: 'Alice the Fox has 100 USDT crypto and wants $100 cash. Bob the Bear has $100 cash and wants 100 USDT crypto. They find each other and agree to trade!',
            aliceMood: 'happy',
            bobMood: 'happy',
            aliceSpeech: 'I want to sell 100 USDT!',
            bobSpeech: "I'll buy it for $100!",
            buttonText: '🏦 Deposit Collateral →',
            buttonClass: 'btn-primary',
        },
        {
            title: '🏦 Step 2: Both Lock Their Deposits!',
            description: 'Both players deposit collateral into the smart contract vault. Alice puts in 200 USDT (100 trade + 100 deposit) and Bob puts in 100 USDT (deposit). Now both have skin in the game!',
            aliceMood: 'thinking',
            bobMood: 'thinking',
            aliceSpeech: 'Locked 200 USDT! 🔐',
            bobSpeech: 'Locked 100 USDT! 🔐',
            buttonText: '💸 Bob Sends Fiat →',
            buttonClass: 'btn-primary',
        },
        {
            title: '💸 Step 3: Bob Sends the Cash!',
            description: "Bob sends $100 real cash to Alice through a bank transfer. He clicks 'Payment Sent' in the app. Now Bob has paid both crypto deposit AND fiat — he's deeply invested!",
            aliceMood: 'money',
            bobMood: 'nervous',
            aliceSpeech: 'I got the $100! 💰',
            bobSpeech: 'I sent the money! 🙏',
            buttonText: '✅ Alice Confirms →',
            buttonClass: 'btn-success',
        },
        {
            title: '✅ Step 4: Alice Confirms Receipt!',
            description: 'Alice confirms she received the fiat payment. This tells the smart contract to release everything! Honesty pays off — literally!',
            aliceMood: 'happy',
            bobMood: 'excited',
            aliceSpeech: "Yes, I got Bob's $100!",
            bobSpeech: 'Almost there! 🤞',
            buttonText: '🎉 Complete Trade! →',
            buttonClass: 'btn-success',
        },
        {
            title: '🎉 Step 5: Everyone Wins!',
            description: 'The smart contract releases everything! Alice gets her 100 USDT deposit back. Bob gets 100 USDT (the trade) + his 100 USDT deposit back. Both end up exactly where they should be!',
            aliceMood: 'celebrating',
            bobMood: 'celebrating',
            aliceSpeech: 'Fair trade! 🎊',
            bobSpeech: 'Got my crypto! 🚀',
            buttonText: null,
            buttonClass: null,
        },
    ]

    const stage = stages[step]

    return (
        <div className="game-container page-container">
            {/* Flying coins animation */}
            {showCoins && <FlyingCoins direction={coinDirection} />}
            {showConfetti && <Confetti />}

            {/* Header */}
            <div className="game-header">
                <button className="game-back-btn" onClick={onBack}>
                    ←
                </button>
                <div className="game-title">🎮 TrustSwap Adventure</div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span className="badge badge-warning">Trade: 100 USDT ↔ $100</span>
                </div>
            </div>

            {/* Progress */}
            <ProgressBar currentStep={step} />

            {/* Stage Content */}
            <div className="game-stage">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        className="stage-content"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.4 }}
                    >
                        <h2 className="stage-title">{stage.title}</h2>
                        <p className="stage-description">{stage.description}</p>

                        {/* Trade Arena */}
                        <div className="trade-arena">
                            {/* Alice Panel */}
                            <motion.div
                                className="trader-panel alice"
                                layout
                                animate={step === 4 ? { borderColor: 'rgba(16, 185, 129, 0.5)', boxShadow: '0 0 30px rgba(16, 185, 129, 0.2)' } : {}}
                            >
                                <Mascot type="alice" mood={stage.aliceMood} speech={stage.aliceSpeech} />
                                <div className="trader-info" style={{ marginTop: '2rem' }}>
                                    <div className="trader-name" style={{ color: '#f97316' }}>🦊 Alice</div>
                                    <div className="trader-role">Crypto Seller</div>
                                </div>
                                <div className="trader-balance">
                                    <div className="balance-row">
                                        <span className="balance-label">🪙 Crypto</span>
                                        <span className="balance-value">{balances.alice.crypto} USDT</span>
                                    </div>
                                    <div className="balance-row">
                                        <span className="balance-label">💵 Fiat</span>
                                        <span className="balance-value">${balances.alice.fiat}</span>
                                    </div>
                                    {step >= 4 && (
                                        <motion.div
                                            className="balance-row"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                        >
                                            <span className="balance-label">🔓 Returned</span>
                                            <span className="balance-value balance-positive">+{balances.alice.deposit} USDT</span>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Center: Vault */}
                            <div className="center-element">
                                <Vault
                                    amount={balances.vault}
                                    glowing={step >= 1 && step < 4}
                                    label="Smart Contract"
                                />
                                {step > 0 && step < 4 && (
                                    <motion.div
                                        className="arrow-flow"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        <span className="arrow-animated">→</span>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>locked</span>
                                        <span className="arrow-animated">←</span>
                                    </motion.div>
                                )}
                            </div>

                            {/* Bob Panel */}
                            <motion.div
                                className="trader-panel bob"
                                layout
                                animate={step === 4 ? { borderColor: 'rgba(16, 185, 129, 0.5)', boxShadow: '0 0 30px rgba(16, 185, 129, 0.2)' } : {}}
                            >
                                <Mascot type="bob" mood={stage.bobMood} speech={stage.bobSpeech} />
                                <div className="trader-info" style={{ marginTop: '2rem' }}>
                                    <div className="trader-name" style={{ color: '#06b6d4' }}>🐻 Bob</div>
                                    <div className="trader-role">Fiat Buyer</div>
                                </div>
                                <div className="trader-balance">
                                    <div className="balance-row">
                                        <span className="balance-label">🪙 Crypto</span>
                                        <span className="balance-value">{step >= 4 ? TRADE_AMOUNT : 0} USDT</span>
                                    </div>
                                    <div className="balance-row">
                                        <span className="balance-label">💵 Fiat</span>
                                        <span className="balance-value">${balances.bob.fiat}</span>
                                    </div>
                                    {step >= 4 && (
                                        <motion.div
                                            className="balance-row"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                        >
                                            <span className="balance-label">🔓 Returned</span>
                                            <span className="balance-value balance-positive">+{balances.bob.deposit} USDT</span>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Net balance banner */}
                        <motion.div
                            className="net-balance-banner"
                            key={`net-${step}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <NetBadge label="🦊 Alice Net:" value={balances.aliceNet} />
                            <NetBadge label="🐻 Bob Net:" value={balances.bobNet} />
                            <NetBadge label="🏦 Vault:" value={balances.vault} />
                        </motion.div>

                        {/* Actions */}
                        <div className="action-area" style={{ marginTop: '1.5rem' }}>
                            {stage.buttonText && (
                                <motion.button
                                    className={`btn btn-lg ${stage.buttonClass}`}
                                    onClick={nextStep}
                                    disabled={animating}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    {animating ? '⏳ Processing...' : stage.buttonText}
                                </motion.button>
                            )}
                            {step === 4 && (
                                <div className="action-buttons">
                                    <motion.button
                                        className="btn btn-primary btn-lg"
                                        onClick={resetGame}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        🔄 Play Again
                                    </motion.button>
                                    <motion.button
                                        className="btn btn-danger btn-lg"
                                        onClick={onViewScenarios}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 }}
                                    >
                                        🧪 What If Someone Cheats?
                                    </motion.button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
