import type { IconName } from '../components/Icon'

export const navItems = [
  { label: 'Product', href: '#product' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
]

export const features: Array<{ icon: IconName; title: string; description: string; accent: string }> = [
  {
    icon: 'spark',
    title: 'AI project planning',
    description: 'Turn rough product ideas into structured execution plans.',
    accent: 'from-violet/15 to-violet/0',
  },
  {
    icon: 'split',
    title: 'Technical task breakdown',
    description: 'Convert product goals into clear engineering tasks.',
    accent: 'from-mint/60 to-mint/0',
  },
  {
    icon: 'file',
    title: 'Living documentation',
    description: 'Keep product context, decisions, and documentation connected.',
    accent: 'from-[#ffdca8]/55 to-[#ffdca8]/0',
  },
  {
    icon: 'layers',
    title: 'Execution workspace',
    description: 'Move from planning to implementation without losing context.',
    accent: 'from-[#cbd6ff]/60 to-[#cbd6ff]/0',
  },
]

export const workflowSteps = [
  { number: '01', title: 'Describe', description: 'Tell ForgeFlow what you want to build.' },
  { number: '02', title: 'Plan', description: 'Generate a structured product and technical plan.' },
  { number: '03', title: 'Organize', description: 'Turn the plan into milestones and tasks.' },
  { number: '04', title: 'Ship', description: 'Move from idea to implementation with context intact.' },
]
