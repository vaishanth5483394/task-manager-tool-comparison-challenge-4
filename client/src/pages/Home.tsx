/**
 * Control Room Ledger design: a measured comparison overview with warm editorial texture,
 * asymmetrical workboard layout, compact metadata, and bright Ledger Orange signals.
 */
import { ArrowUpRight, CheckCircle2, Code2, FileText, Gauge, Sparkles } from "lucide-react";

const dimensions = [
  ["01", "Speed", "Time from blank page to a working app."],
  ["02", "Control", "Which decisions came from you, and which came from the tool?"],
  ["03", "Code Quality", "Can another developer navigate the source with confidence?"],
  ["04", "Explainability", "Can you point to the logic and explain why it exists?"],
  ["05", "Editability", "How much work does the next requirement create?"],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f2e9] text-[#20201e]">
      <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-[#ded5c9] pb-5">
          <div className="flex items-center gap-3">
            <img className="h-9 w-9" src="/manus-storage/control-room-ledger-mark_8b7e0886.png" alt="Ledger mark" />
            <span className="font-mono text-[10px] font-medium tracking-[0.14em]">LEDGER / COMPARISON</span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#786f65] sm:block">CHALLENGE 04 · TASK MANAGER</span>
        </header>

        <section className="relative grid overflow-hidden border-b border-[#ded5c9] py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10">
            <p className="mb-5 font-mono text-[10px] font-medium tracking-[0.13em] text-[#f26b38]">EVIDENCE, NOT HYPE</p>
            <h1 className="max-w-[720px] font-serif text-[clamp(3.4rem,8vw,7.5rem)] leading-[.83] tracking-[-.075em]">Two ways to build <em className="font-normal">one</em> list.</h1>
            <p className="mt-8 max-w-[430px] text-[15px] leading-7 text-[#786f65]">The difference is not just what ships on Friday. It is how quickly the next change makes sense on Monday.</p>
            <div className="mt-8 flex flex-wrap gap-5 font-mono text-[10px] tracking-[0.1em]"><span><b className="mr-2 text-[#f26b38]">03</b> CORE ACTIONS</span><span><b className="mr-2 text-[#f26b38]">02</b> BUILD RECORDS</span><span><b className="mr-2 text-[#f26b38]">05</b> DIMENSIONS</span></div>
          </div>
          <div className="relative z-10 mt-10 hidden min-h-[318px] lg:block"><img className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-45" src="/manus-storage/control-room-ledger-hero_628a9293.png" alt="Editorial workstation of task-planning materials" /><div className="absolute bottom-0 left-0 w-[86%] border-l-[3px] border-[#f26b38] bg-[#20201e] p-5 text-[#fffdfa]"><p className="font-mono text-[10px] tracking-[0.12em] text-[#f8b095]">CURRENT RECORD / CHALLENGE 04</p><div className="mt-4 grid grid-cols-3 gap-3 font-mono text-[10px] tracking-[0.08em]"><span><b className="block text-lg font-medium text-white">ADD</b>TASK</span><span><b className="block text-lg font-medium text-white">TOGGLE</b>STATUS</span><span><b className="block text-lg font-medium text-white">FILTER</b>VIEW</span></div></div></div>
        </section>

        <section className="py-10">
          <div className="mb-6 flex items-end justify-between"><div><p className="font-mono text-[10px] tracking-[0.13em] text-[#f26b38]">OPEN THE BUILDS</p><h2 className="mt-2 max-w-[680px] font-serif text-4xl tracking-[-.05em]">Same behavior. Different relationship with code.</h2></div><FileText className="mb-1 hidden text-[#20201e] sm:block" size={22} /></div>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(270px,.72fr)]">
            <a className="group relative min-h-[390px] overflow-hidden border border-[#ded5c9] bg-[#fffdfa] p-7 shadow-[10px_12px_0_rgba(32,32,30,.06)] transition-transform duration-200 hover:-translate-y-1" href="/vibe-version/"><img className="absolute bottom-0 right-0 h-[66%] w-[63%] object-cover opacity-35 mix-blend-multiply transition-opacity duration-200 group-hover:opacity-55" src="/manus-storage/control-room-ledger-build-a_abb087c6.png" alt="Abstract build artifacts" /><div className="relative flex h-full flex-col"><div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[0.11em] text-[#786f65]">BUILD 01 / VIBE VERSION</span><Sparkles size={18} className="text-[#f26b38]" /></div><div className="mt-11 max-w-[340px]"><h3 className="font-serif text-5xl tracking-[-.06em]">Rapid prototype</h3><p className="mt-2 text-sm leading-6 text-[#786f65]">A full visual interface assembled as a compact, generated-style task surface.</p></div><div className="mt-auto grid max-w-[440px] grid-cols-3 border-y border-[#ded5c9] py-4 font-mono text-[10px] tracking-[0.08em]"><span><b className="block text-[#f26b38]">01</b> ADD TASK</span><span><b className="block text-[#f26b38]">02</b> TOGGLE</span><span><b className="block text-[#f26b38]">03</b> FILTER</span></div><span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.1em]">OPEN BUILD <ArrowUpRight size={15} /></span></div></a>
            <aside className="flex min-h-[390px] flex-col border border-[#ded5c9] bg-[#20201e] p-6 text-[#fffdfa]"><div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[0.11em] text-[#b9b1a8]">BUILD 02 / PAIR VERSION</span><Code2 size={18} className="text-[#f26b38]" /></div><h3 className="mt-10 font-serif text-4xl leading-[.9] tracking-[-.06em]">Deliberate workspace</h3><p className="mt-4 text-sm leading-6 text-[#c9c1b8]">A direct, readable task list whose state and behavior are easy to trace.</p><div className="mt-8 space-y-3 border-y border-white/20 py-4 font-mono text-[10px] tracking-[0.08em]"><p className="flex justify-between"><span className="text-[#f8b095]">STATE</span><span>EXPLICIT</span></p><p className="flex justify-between"><span className="text-[#f8b095]">FILTER</span><span>DERIVED VIEW</span></p><p className="flex justify-between"><span className="text-[#f8b095]">ACTIONS</span><span>FOCUSED</span></p></div><a className="mt-auto inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.1em] text-white" href="/pair-version/">OPEN BUILD <ArrowUpRight size={15} /></a></aside>
          </div>
        </section>

        <section className="border-t border-[#ded5c9] py-10"><div className="grid gap-9 lg:grid-cols-[.7fr_1.3fr]"><div><p className="font-mono text-[10px] tracking-[0.13em] text-[#f26b38]">THE COMPARISON LENS</p><h2 className="mt-3 font-serif text-5xl leading-[.9] tracking-[-.06em]">Measure the cost of speed.</h2><div className="mt-7 flex items-center gap-3 text-sm text-[#786f65]"><Gauge size={19} className="text-[#f26b38]" /> Five dimensions to document.</div></div><div className="divide-y divide-[#ded5c9] border-y border-[#ded5c9]">{dimensions.map(([number, title, description]) => <div key={number} className="grid grid-cols-[40px_130px_1fr] gap-3 py-4"><span className="font-mono text-[10px] text-[#f26b38]">{number}</span><strong className="text-sm">{title}</strong><span className="text-sm leading-6 text-[#786f65]">{description}</span></div>)}</div></div></section>

        <footer className="flex flex-col gap-3 border-t border-[#ded5c9] pt-5 font-mono text-[10px] tracking-[0.09em] text-[#786f65] sm:flex-row sm:items-center sm:justify-between"><span>LEDGER ORANGE / #F26B38</span><span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#f26b38]" /> BUILD, MEASURE, EXPLAIN</span></footer>
      </div>
    </div>
  );
}
