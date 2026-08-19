import { EasterEgg } from './components/EasterEgg'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { DemoPlanner } from './sections/DemoPlanner'
import { FeaturesSection } from './sections/FeaturesSection'
import { FinalCTA } from './sections/FinalCTA'
import { Hero } from './sections/Hero'
import { ProblemSolutionSection } from './sections/ProblemSolutionSection'
import { WorkflowSection } from './sections/WorkflowSection'

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink antialiased">
      <Navbar />
      <main>
        <Hero />
        <DemoPlanner />
        <FeaturesSection />
        <WorkflowSection />
        <ProblemSolutionSection />
        <FinalCTA />
      </main>
      <Footer />
      <EasterEgg />
    </div>
  )
}

export default App
