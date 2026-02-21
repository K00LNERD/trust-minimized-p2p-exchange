import { useMemo } from 'react'

export default function BackgroundParticles() {
    const particles = useMemo(() => {
        const colors = ['#7c3aed', '#06b6d4', '#ec4899', '#f97316', '#10b981']
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            size: Math.random() * 200 + 50,
            x: Math.random() * 100,
            y: Math.random() * 100,
            color: colors[i % colors.length],
            delay: Math.random() * 5,
            duration: Math.random() * 10 + 8,
        }))
    }, [])

    return (
        <div className="bg-particles">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        background: p.color,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                    }}
                />
            ))}
        </div>
    )
}
