import type { Metadata } from 'next'
import TaskSubmitForm from '@/components/TaskSubmitForm'

export const metadata: Metadata = {
  title: "Demo — Agent.exe',
  description: "Watch Agent.exe automate real desktop tasks and submit your own to see it in action.',
}

const DEMO_CLIPS = [
  {
    title: "Booking a flight end-to-end',
    duration: "2m 14s',
    desc: "Agent opens Chrome, searches Google Flights, compares options, selects the cheapest nonstop, and completes checkout.',
    thumb: "https://picsum.photos/seed/demo-flight/640/360',
  },
  {
    title: "Drafting a board summary from Notion',
    duration: "3m 47s',
    desc: "Agent reads 11 Notion pages, extracts key metrics, and drafts a structured 2-page summary in Google Docs.',
    thumb: "https://picsum.photos/seed/demo-notion/640/360',
  },
  {
    title: "Scheduling follow-up emails from calendar',
    duration: "1m 58s',
    desc: "Agent reads yesterday\'s meeting notes, drafts personalized follow-ups, and schedules them for 9am delivery.",
    thumb: "https://picsum.photos/seed/demo-email/640/360',
  },
]

export default function DemoPage() {
  return (
    <div className=\"max-w-7xl mx-auto px-6 sm:px-10 py-20\">
      {/* Header */}
      <div className=\"mb-16 max-w-[44ch]\">
        <p className=\"text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4\">Demo</p>
        <h1 className=\"text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 leading-tight mb-4\">
          See it run real tasks.
        </h1>
        <p className=\"text-zinc-400 leading-relaxed\">
          These recordings are unedited. Real browser, real mouse, real results.
        </p>
      </div>

      {/* Demo clips — asymmetric grid */}
      <div className=\"grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mb-20\">
        {/* Featured clip */}
        <div className=\"group rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden\">
          <div className=\"relative aspect-video bg-zinc-800 overflow-hidden\">
            <img
              src={DEMO_CLIPS[0].thumb}
              alt={DEMO_CLIPS[0].title}
              className=\"w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300\"
            />
            <div className=\"absolute inset-0 flex items-center justify-center\">
              <div className=\"w-14 h-14 rounded-full bg-zinc-950/80 border border-zinc-700 flex items-center justify-center backdrop-blur-sm\">
                <div className=\"w-0 h-0 border-t-[7px] border-b-[7px] border-l-[12px] border-transparent border-l-accent ml-1\" />
              </div>
            </div>
            <span className=\"absolute bottom-3 right-3 text-xs font-mono bg-zinc-950/80 px-2 py-0.5 rounded text-zinc-400\">
              {DEMO_CLIPS[0].duration}
            </span>
          </div>
          <div className=\"p-5\">
            <h3 className=\"font-semibold text-zinc-100 mb-1\">{DEMO_CLIPS[0].title}</h3>
            <p className=\"text-sm text-zinc-500 leading-relaxed\">{DEMO_CLIPS[0].desc}</p>
          </div>
        </div>

        {/* Side clips */}
        <div className=\"flex flex-col gap-6\">
          {DEMO_CLIPS.slice(1).map((clip) => (
            <div
              key={clip.title}
              className=\"group rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden flex flex-col\"
            >
              <div className=\"relative aspect-video bg-zinc-800 overflow-hidden\">
                <img
                  src={clip.thumb}
                  alt={clip.title}
                  className=\"w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300\"
                />
                <div className=\"absolute inset-0 flex items-center justify-center\">
                  <div className=\"w-10 h-10 rounded-full bg-zinc-950/80 border border-zinc-700 flex items-center justify-center backdrop-blur-sm\">
                    <div className=\"w-0 h-0 border-t-[5px] border-b-[5px] border-l-[9px] border-transparent border-l-accent ml-0.5\" />
                  </div>
                </div>
                <span className=\"absolute bottom-2 right-2 text-[10px] font-mono bg-zinc-950/80 px-1.5 py-0.5 rounded text-zinc-500\">
                  {clip.duration}
                </span>
              </div>
              <div className=\"p-4 flex-1\">
                <h3 className=\"font-medium text-sm text-zinc-200 mb-1\">{clip.title}</h3>
                <p className=\"text-xs text-zinc-500 leading-relaxed\">{clip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task submit form */}
      <div className=\"grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 border-t border-zinc-800/50 pt-16\">
        <div>
          <h2 className=\"text-2xl font-bold tracking-tight text-zinc-100 mb-3\">
            Try the simulator
          </h2>
          <p className=\"text-zinc-400 leading-relaxed text-[15px] max-w-[44ch]\">
            Describe a task and see how Agent.exe plans and executes it step-by-step.
            The simulator runs against a sandboxed environment — no real actions are taken.
          </p>
          <ul className=\"mt-6 space-y-2 text-sm text-zinc-500\">
            {[
              "Research and summarize a topic from multiple sites',
              'Fill out a multi-step web form',
              'Extract data from a dashboard and format it',
              'Draft and schedule an email with context',
            ].map((ex) => (
              <li key={ex} className="flex items-start gap-2">
                <span className="text-accent mt-0.5 shrink-0">-</span>
                {ex}
              </li>
            ))}
          </ul>
        </div>
        <TaskSubmitForm />
      </div>
    </div>
  )
}
