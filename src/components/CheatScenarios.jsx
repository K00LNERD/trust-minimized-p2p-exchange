import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'

const SCENARIOS = [
    {
        id: 'honest',
        type: 'honest',
        emoji: '🎉',
        title: 'Both Play Fair!',
        subtitle: 'The Happy Path — Everyone Wins',
        steps: [
            { type: 'good', emoji: '🏦', title: 'Both deposit collateral', desc: 'Alice locks 200 USDT, Bob locks 100 USDT into the vault.' },
            { type: 'good', emoji: '💸', title: 'Bob sends $100 fiat to Alice', desc: 'Bob pays via bank transfer and marks it "sent" in the app.' },
            { type: 'good', emoji: '✅', title: 'Alice confirms receipt', desc: 'Alice honestly confirms she received the $100.' },
            { type: 'good', emoji: '🎊', title: 'Smart contract settles!', desc: 'Alice gets her 100 USDT deposit back. Bob gets 100 USDT trade + his deposit. Everyone is happy!' },
        ],
        aliceMood: 'celebrating',
        bobMood: 'celebrating',
        aliceResult: '±$0 (Got $100 fiat, gave 100 USDT)',
        bobResult: '±$0 (Got 100 USDT, paid $100 fiat)',
        verdict: '✅ Both parties end up exactly where they should! Fair trade!',
        verdictColor: '#10b981',
    },
    {
        id: 'cheat-alice',
        type: 'cheat-alice',
        emoji: '🦊😈',
        title: 'Alice Lies!',
        subtitle: "Alice got the cash but won't confirm it",
        steps: [
            { type: 'neutral', emoji: '🏦', title: 'Both deposit collateral', desc: 'Alice: 200 USDT, Bob: 100 USDT locked in vault.' },
            { type: 'good', emoji: '💸', title: 'Bob sends $100 fiat', desc: 'Bob honestly sends $100 to Alice.' },
            { type: 'bad', emoji: '🦊', title: 'Alice refuses to confirm!', desc: 'Alice lies and says she never got the money, hoping to keep both the fiat AND her crypto.' },
            { type: 'bad', emoji: '🔒', title: 'Funds stay LOCKED forever!', desc: 'The vault keeps all 300 USDT locked. Alice LOSES 200 USDT. She only gained $100 fiat, so her net loss is $100!' },
        ],
        aliceMood: 'angry',
        bobMood: 'sad',
        aliceResult: '-$100 net (Got $100 fiat, but lost 200 USDT!)',
        bobResult: '-$200 net (Lost 100 USDT deposit + $100 fiat)',
        verdict: '❌ Alice loses MORE than she gains! Cheating is irrational! Bob also loses, making it a lose-lose.',
        verdictColor: '#ef4444',
    },
    {
        id: 'cheat-bob',
        type: 'cheat-bob',
        emoji: '🐻😈',
        title: 'Bob Never Pays!',
        subtitle: 'Bob marked "sent" but never actually paid',
        steps: [
            { type: 'neutral', emoji: '🏦', title: 'Both deposit collateral', desc: 'Alice: 200 USDT, Bob: 100 USDT locked in vault.' },
            { type: 'bad', emoji: '🐻', title: "Bob doesn't send fiat!", desc: "Bob marks payment as sent but never actually transfers the $100." },
            { type: 'neutral', emoji: '🦊', title: 'Alice waits...', desc: "Alice checks her bank. No money arrived. She won't confirm!" },
            { type: 'bad', emoji: '🔒', title: 'Funds stay LOCKED!', desc: "The vault keeps all 300 USDT locked. Bob LOSES his 100 USDT deposit. He didn't gain anything!" },
        ],
        aliceMood: 'sad',
        bobMood: 'angry',
        aliceResult: '-$200 net (Lost 200 USDT in vault, got nothing)',
        bobResult: '-$100 net (Lost 100 USDT deposit, saved $100 fiat)',
        verdict: '❌ Bob loses his deposit for nothing! Both parties suffer. Cheating makes everyone worse off!',
        verdictColor: '#ef4444',
    },
]

function ScenarioDetail({ scenario }) {
    return (
        <motion.div
            className="scenario-detail"
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Mascots reaction */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '2rem' }}>
                <div style={{ textAlign: 'center' }}>
                    <Mascot type="alice" mood={scenario.aliceMood} />
                    <p style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {scenario.aliceResult}
                    </p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <Mascot type="bob" mood={scenario.bobMood} />
                    <p style={{ marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {scenario.bobResult}
                    </p>
                </div>
            </div>

            {/* Step by step */}
            <div className="scenario-flow">
                {scenario.steps.map((step, i) => (
                    <motion.div
                        key={i}
                        className={`flow-step ${step.type}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                    >
                        <div className="flow-step-number">{step.emoji}</div>
                        <div className="flow-step-content">
                            <h4>{step.title}</h4>
                            <p>{step.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Verdict */}
            <motion.div
                style={{
                    marginTop: '1.5rem',
                    padding: '1rem 1.5rem',
                    background: `${scenario.verdictColor}15`,
                    border: `1px solid ${scenario.verdictColor}40`,
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: scenario.verdictColor,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                {scenario.verdict}
            </motion.div>
        </motion.div>
    )
}

export default function CheatScenarios({ onBack }) {
    const [activeScenario, setActiveScenario] = useState(null)

    return (
        <div className="scenarios-container page-container">
            {/* Header */}
            <div className="game-header" style={{ marginBottom: '2rem' }}>
                <button className="game-back-btn" onClick={onBack}>
                    ←
                </button>
                <div className="game-title">🧪 What If Someone Cheats?</div>
                <div />
            </div>

            <div className="scenarios-header">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="gradient-text">Game Theory</span> in Action! 🎮
                </motion.h1>
                <motion.p
                    className="section-subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    Click a scenario to see what happens when someone tries to cheat.
                    Spoiler: It never pays off! 😏
                </motion.p>
            </div>

            {/* Scenario Cards */}
            <div className="scenarios-grid">
                {SCENARIOS.map((scenario, i) => (
                    <motion.div
                        key={scenario.id}
                        className={`scenario-card ${scenario.type} ${activeScenario === scenario.id ? 'active' : ''}`}
                        onClick={() => setActiveScenario(activeScenario === scenario.id ? null : scenario.id)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.15 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="scenario-emoji">{scenario.emoji}</div>
                        <h3>{scenario.title}</h3>
                        <p>{scenario.subtitle}</p>
                        <div style={{ marginTop: '1rem' }}>
                            <span className={`badge ${scenario.type === 'honest' ? 'badge-success' : 'badge-danger'}`}>
                                {scenario.type === 'honest' ? '✅ Everyone Wins' : '❌ Everyone Loses'}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Active scenario detail */}
            <AnimatePresence mode="wait">
                {activeScenario && (
                    <ScenarioDetail
                        key={activeScenario}
                        scenario={SCENARIOS.find(s => s.id === activeScenario)}
                    />
                )}
            </AnimatePresence>

            {/* Payoff Matrix */}
            <motion.div
                className="payoff-matrix"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                    📊 The Payoff Matrix
                </h3>
                <p className="section-subtitle" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    Why honest behavior is always the best strategy (Nash Equilibrium!)
                </p>

                <div className="matrix-grid">
                    <motion.div
                        className="matrix-cell highlight"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="matrix-label">Both Cooperate</div>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🦊🤝🐻</div>
                        <div className="matrix-result">
                            <span className="badge badge-success">Alice: ±$0</span>
                            <span className="badge badge-success">Bob: ±$0</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--accent-green)', marginTop: '0.5rem', fontWeight: 600 }}>
                            ⭐ NASH EQUILIBRIUM
                        </p>
                    </motion.div>

                    <motion.div
                        className="matrix-cell danger"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="matrix-label">Alice Cheats</div>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🦊😈🐻😢</div>
                        <div className="matrix-result">
                            <span className="badge badge-danger">Alice: -$100</span>
                            <span className="badge badge-danger">Bob: -$200</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--accent-red)', marginTop: '0.5rem', fontWeight: 600 }}>
                            ❌ BOTH LOSE
                        </p>
                    </motion.div>

                    <motion.div
                        className="matrix-cell danger"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="matrix-label">Bob Cheats</div>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🦊😢🐻😈</div>
                        <div className="matrix-result">
                            <span className="badge badge-danger">Alice: -$200</span>
                            <span className="badge badge-danger">Bob: -$100</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--accent-red)', marginTop: '0.5rem', fontWeight: 600 }}>
                            ❌ BOTH LOSE
                        </p>
                    </motion.div>

                    <motion.div
                        className="matrix-cell"
                        style={{ opacity: 0.5 }}
                    >
                        <div className="matrix-label">Both Cheat</div>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🦊😈🐻😈</div>
                        <div className="matrix-result">
                            <span className="badge badge-warning">N/A</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontWeight: 600 }}>
                            🚫 CAN'T HAPPEN
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Key Insight */}
            <motion.div
                style={{
                    marginTop: '2rem',
                    padding: '2rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-xl)',
                    textAlign: 'center',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
                    💡 The Big Insight
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}>
                    We can't <strong>prove</strong> that fiat was sent (it's off-chain!), but we can make it
                    <strong style={{ color: 'var(--accent-green)' }}> economically irrational to cheat</strong>.
                    By requiring both parties to deposit equal collateral, any cheating results in a{' '}
                    <strong style={{ color: 'var(--accent-red)' }}>net loss</strong> for the cheater.
                    This is called <strong style={{ color: 'var(--accent-yellow)' }}>incentive-compatible mechanism design</strong>! 🧠
                </p>

                <motion.button
                    className="btn btn-primary"
                    style={{ marginTop: '1.5rem' }}
                    onClick={onBack}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    🏠 Back to Home
                </motion.button>
            </motion.div>
        </div>
    )
}
