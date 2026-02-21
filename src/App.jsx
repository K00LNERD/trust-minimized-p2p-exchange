import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Landing from './components/Landing'
import GameFlow from './components/GameFlow'
import CheatScenarios from './components/CheatScenarios'
import BackgroundParticles from './components/BackgroundParticles'

function App() {
  const [page, setPage] = useState('landing') // landing | game | scenarios

  return (
    <>
      <BackgroundParticles />
      <AnimatePresence mode="wait">
        {page === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <Landing
              onStartGame={() => setPage('game')}
              onViewScenarios={() => setPage('scenarios')}
            />
          </motion.div>
        )}
        {page === 'game' && (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <GameFlow
              onBack={() => setPage('landing')}
              onViewScenarios={() => setPage('scenarios')}
            />
          </motion.div>
        )}
        {page === 'scenarios' && (
          <motion.div
            key="scenarios"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <CheatScenarios onBack={() => setPage('landing')} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
