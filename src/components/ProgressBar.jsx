import { motion } from 'framer-motion'

const STAGES = [
    { icon: '🤝', label: 'Match' },
    { icon: '🏦', label: 'Deposit' },
    { icon: '💸', label: 'Fiat Pay' },
    { icon: '✅', label: 'Confirm' },
    { icon: '🎉', label: 'Settle' },
]

export default function ProgressBar({ currentStep = 0 }) {
    return (
        <div className="progress-container">
            {STAGES.map((stage, i) => (
                <div className="progress-step" key={i}>
                    <motion.div
                        className={`step-circle ${i < currentStep ? 'completed' : i === currentStep ? 'active' : ''}`}
                        initial={false}
                        animate={
                            i === currentStep
                                ? { scale: [1, 1.1, 1] }
                                : { scale: 1 }
                        }
                        transition={{ duration: 1.5, repeat: i === currentStep ? Infinity : 0 }}
                    >
                        {i < currentStep ? '✓' : stage.icon}
                    </motion.div>
                    <span className="step-label" style={{ color: i <= currentStep ? '#f8fafc' : undefined }}>
                        {stage.label}
                    </span>
                    {i < STAGES.length - 1 && (
                        <div className={`step-line ${i < currentStep ? 'active' : ''}`} />
                    )}
                </div>
            ))}
        </div>
    )
}
