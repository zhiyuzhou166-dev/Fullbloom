import { AnimatePresence, motion } from 'framer-motion'
import { useExperience } from './context/ExperienceContext'
import { ProgressIndicator } from './components/ProgressIndicator'
import { WelcomePage } from './pages/WelcomePage'
import { StoreScene } from './pages/StoreScene'
import { CoffeeBar } from './pages/CoffeeBar'
import { SeatSelection } from './pages/SeatSelection'
import { FlowerMarket } from './pages/FlowerMarket'
import { WrappingStation } from './pages/WrappingStation'
import { GreetingCardPage } from './pages/GreetingCardPage'
import { FinalCreation } from './pages/FinalCreation'

export default function App() {
  const { state } = useExperience()
  const step = state.currentStep

  return (
    <>
      <ProgressIndicator />
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {step === 'welcome' && <WelcomePage />}
          {step === 'store' && <StoreScene />}
          {step === 'coffee' && <CoffeeBar />}
          {step === 'seat' && <SeatSelection />}
          {step === 'flowers' && <FlowerMarket />}
          {step === 'wrapping' && <WrappingStation />}
          {step === 'card' && <GreetingCardPage />}
          {step === 'creation' && <FinalCreation />}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
