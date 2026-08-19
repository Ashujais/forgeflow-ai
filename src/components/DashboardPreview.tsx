import { Icon, type IconName } from './Icon'

const sidebar: Array<{ label: string; icon: IconName; active?: boolean }> = [
  { label: 'Overview', icon: 'grid', active: true },
  { label: 'Projects', icon: 'layers' },
  { label: 'AI Planner', icon: 'spark' },
  { label: 'Tasks', icon: 'tasks' },
  { label: 'Docs', icon: 'file' },
]

const milestones = [
  { name: 'Product foundation', done: true },
  { name: 'Data pipeline', done: true },
  { name: 'Analytics dashboard', done: false },
  { name: 'Launch preparation', done: false },
]

const tasks = [
  { label: 'Define API schema', tag: 'Backend', color: 'bg-[#f0edff] text-[#5d54e7]' },
  { label: 'Build ingestion service', tag: 'Backend', color: 'bg-[#f0edff] text-[#5d54e7]' },
  { label: 'Create dashboard layout', tag: 'Design', color: 'bg-[#e6faf1] text-[#15855b]' },
  { label: 'Configure deployment', tag: 'DevOps', color: 'bg-[#fff4dd] text-[#a46a11]' },
]

export function DashboardPreview() {
  return (
    <div className="dashboard-shell relative isolate overflow-hidden rounded-[22px] border border-[#dce0e8] bg-white shadow-float">
      <div className="flex h-11 items-center justify-between border-b border-line bg-[#fbfbfc] px-3.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-ink"><span className="h-2 w-2 rotate-45 bg-mint" /></span>
          <span className="truncate text-[11px] font-semibold tracking-[-0.01em] text-ink sm:text-xs">ForgeFlow Workspace</span>
          <span className="hidden rounded-full border border-line bg-white px-2 py-0.5 text-[9px] font-medium text-muted sm:inline">Launch Developer Analytics</span>
        </div>
        <div className="flex items-center gap-2 text-muted"><Icon name="search" className="h-3.5 w-3.5" /><span className="h-5 w-5 rounded-full bg-[#d8dce6]" /></div>
      </div>
      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-[130px_minmax(0,1fr)]">
        <aside className="hidden border-r border-line bg-[#fcfcfd] p-2 sm:block">
          <div className="space-y-0.5">
            {sidebar.map((item) => (
              <div key={item.label} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[9px] font-medium ${item.active ? 'bg-[#edecff] text-[#5148d8]' : 'text-[#737989]'}`}>
                <Icon name={item.icon} className="h-3.5 w-3.5" strokeWidth={1.7} /> {item.label}
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-2 px-2 py-1.5 text-[9px] font-medium text-[#737989]"><Icon name="settings" className="h-3.5 w-3.5" />Settings</div>
        </aside>
        <div className="min-w-0 bg-white p-3 sm:p-4 lg:p-5">
          <div className="flex flex-col gap-3 border-b border-line pb-3 sm:flex-row sm:items-start sm:justify-between sm:gap-2 sm:pb-4">
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-1.5 text-[9px] font-medium text-muted"><span>Projects</span><Icon name="chevron" className="h-2.5 w-2.5" /><span>Launch Developer Analytics</span></div>
              <div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-bold tracking-[-0.03em] text-ink sm:text-[15px]">Launch Developer Analytics</h3><span className="rounded-full bg-[#fff3dd] px-2 py-0.5 text-[9px] font-bold text-[#986011]">In progress</span></div>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-[#22b875]" />Last updated just now</div>
          </div>
          <div className="mt-3 grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_168px] lg:gap-4">
            <div className="min-w-0 space-y-3">
              <section aria-label="Project brief" className="rounded-xl border border-line bg-[#fbfbfc] p-3">
                <div className="mb-2 flex items-center justify-between"><span className="text-[10px] font-bold text-ink">Project Brief</span><Icon name="more" className="h-3.5 w-3.5 text-muted" /></div>
                <p className="text-[10px] leading-[1.55] text-[#535969]"><strong className="font-semibold text-ink">Goal: </strong>Create a lightweight analytics platform for developer teams.</p>
              </section>
              <section aria-label="Project milestones" className="rounded-xl border border-line p-3">
                <div className="mb-2.5 flex items-center justify-between"><span className="text-[10px] font-bold text-ink">Milestones</span><span className="text-[9px] font-semibold text-muted">2 / 4 complete</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#e8eaf0]"><div className="dashboard-progress h-full w-1/2 rounded-full bg-violet" /></div>
                <div className="mt-2.5 grid gap-1.5 xs:grid-cols-2">
                  {milestones.map((item) => <div key={item.name} className="flex min-w-0 items-center gap-1.5 text-[9px] text-[#5d6371]"><span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full ${item.done ? 'bg-mint text-ink' : 'border border-[#cdd1dc]'}`}>{item.done && <Icon name="check" className="h-2.5 w-2.5" strokeWidth={2.4} />}</span><span className="truncate">{item.name}</span></div>)}
                </div>
              </section>
              <section aria-label="Project tasks" className="rounded-xl border border-line p-3">
                <div className="mb-2.5 flex items-center justify-between"><span className="text-[10px] font-bold text-ink">Next tasks</span><span className="text-[9px] font-semibold text-[#5148d8]">View board</span></div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {tasks.map((task) => <div key={task.label} className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-[#fcfcfd] px-2 py-2"><span className="h-2 w-2 shrink-0 rounded-full bg-violet/50" /><span className="min-w-0 flex-1 truncate text-[9px] font-medium text-ink">{task.label}</span><span className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-semibold ${task.color}`}>{task.tag}</span></div>)}
                </div>
              </section>
            </div>
            <aside className="rounded-xl border border-[#d9d7ff] bg-[#f7f6ff] p-3 lg:min-h-[200px]">
              <div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-md bg-violet text-white"><Icon name="spark" className="h-3 w-3" strokeWidth={2} /></span><span className="text-[10px] font-bold text-ink">AI Planner</span></div>
              <p className="mt-4 text-[11px] font-semibold leading-snug tracking-[-0.015em] text-ink">Your product plan is ready.</p>
              <p className="mt-1.5 text-[9px] leading-relaxed text-muted">Review milestones, scope, and the technical tasks generated from your brief.</p>
              <a href="#product" className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-ink px-2 py-2 text-[9px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#292c35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2">Review plan <Icon name="arrow" className="h-3 w-3" /></a>
            </aside>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-12 -bottom-12 -z-10 h-24 rounded-full bg-violet/10 blur-3xl" />
    </div>
  )
}
