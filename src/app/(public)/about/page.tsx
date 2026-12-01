import Link from "next/link"
import { ArrowRight, Blocks, Compass, Layers3, Lightbulb, MonitorSmartphone, ShieldCheck, Workflow } from "lucide-react"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

const capabilities = [
  {
    icon: Layers3,
    title: "Brand and identity",
    description: "A clear identity gives people a reason to recognise and remember your business. We help shape the visual foundations that make your brand consistent and credible.",
  },
  {
    icon: MonitorSmartphone,
    title: "Websites and digital experiences",
    description: "From a focused landing page to a full business website, we create useful online experiences that explain what you do and make it easier for customers to take the next step.",
  },
  {
    icon: Workflow,
    title: "Applications and business systems",
    description: "When off-the-shelf tools no longer fit, we design and build digital applications and workflows around the way your business actually operates.",
  },
  {
    icon: Blocks,
    title: "Digital infrastructure",
    description: "We help bring the pieces together—from domains and hosting to the systems that keep your digital presence connected and manageable.",
  },
]

const principles = [
  {
    icon: Compass,
    title: "Understand the problem first",
    description: "We start with what the business needs to achieve, not with a technology looking for a use.",
  },
  {
    icon: Lightbulb,
    title: "Make practical choices",
    description: "The right solution should fit the work, the people using it and the resources available. Complexity is not a measure of quality.",
  },
  {
    icon: ShieldCheck,
    title: "Build for the long term",
    description: "Good digital work should be understandable, maintainable and ready to grow as the business changes.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <Navbar />
      <main className="pt-[72px]">
        <section className="relative isolate overflow-hidden bg-[#F7F9FC]">
          <div className="absolute inset-0 -z-10 grid-bg opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="absolute -right-40 -top-48 -z-10 h-[520px] w-[520px] rounded-full bg-teal/10 blur-[100px]" />
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
            <div>
              <p className="mb-5 text-sm font-bold tracking-[0.16em] text-teal-700">ABOUT HEMBOX TECH</p>
              <h1 className="max-w-3xl text-[42px] font-black leading-[1.04] tracking-[-0.035em] sm:text-[58px] lg:text-[66px]">
                Technology that works for the business you&apos;re building.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                HEMBOX Tech is a Zambian technology company helping businesses establish, improve and grow their digital capabilities. We bring brand, web and software work together, so the tools a business depends on work as part of a bigger picture.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/#contact" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coral px-7 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,90,95,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,90,95,0.3)]">
                  Talk to us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/#services" className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-7 text-sm font-semibold text-navy transition hover:border-slate-300 hover:bg-slate-50">
                  Explore our services
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[500px]">
              <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-teal/20 via-transparent to-coral/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[30px] border border-white bg-navy p-7 text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] sm:p-9">
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <img src="/hembox-technologies-logo.svg" alt="Hembox Technologies" className="h-7 w-auto max-w-[220px] brightness-0 invert" />
                  <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-200">Zambia</span>
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-teal">One connected approach</p>
                <div className="mt-5 space-y-3">
                  {[
                    ["01", "Brand", "A recognisable identity"],
                    ["02", "Web", "A useful digital presence"],
                    ["03", "Software", "Tools built around your work"],
                    ["04", "Infrastructure", "The foundations that connect it"],
                  ].map(([number, title, detail], index) => (
                    <div key={number} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-teal/30 hover:bg-white/[0.07]">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-black ${index % 2 === 0 ? "bg-teal text-navy" : "bg-coral text-white"}`}>{number}</span>
                      <div className="min-w-0"><p className="font-bold">{title}</p><p className="mt-0.5 text-sm text-slate-400">{detail}</p></div>
                      <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-sm leading-relaxed text-slate-400">Different disciplines. One joined-up digital foundation for your business.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">WHY WE EXIST</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">A business shouldn&apos;t have to piece its digital world together alone.</h2>
            </div>
            <div className="space-y-5 text-[17px] leading-[1.85] text-slate-600">
              <p>For many growing businesses, the digital side develops in fragments. A logo comes from one place, the website from another, business tools from somewhere else—and none of it quite fits together.</p>
              <p>We believe there is a better way. HEMBOX Tech brings the disciplines of branding, web development and software together under one roof. That means fewer disconnected decisions, a clearer direction and solutions designed with the wider business in mind.</p>
              <p>Our starting point is Zambia, with a focus on the practical needs of small and medium-sized businesses. We want capable digital tools to be within reach of businesses that are serious about what they are building, whatever stage they are at.</p>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F9FC] py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">WHAT WE DO</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">The pieces your business needs to move forward.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">Our work spans the visible parts of your brand and the systems behind them. Start with one requirement or bring us a broader challenge.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {capabilities.map(({ icon: Icon, title, description }, index) => (
                <article key={title} className="group rounded-[26px] border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_18px_50px_rgba(15,23,42,0.07)] sm:p-9">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl ${index % 2 === 0 ? "bg-teal/15 text-teal-800" : "bg-coral/10 text-coral"}`}><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-7 text-xl font-black tracking-tight">{title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
                  <div className="mt-7 h-px w-full bg-slate-100 transition group-hover:bg-teal/30" />
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-navy">Explore services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">HOW WE THINK</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Good technology starts with good judgement.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">We care about the outcome, not just the deliverable. These principles shape how we approach each project.</p>
            </div>
            <div className="divide-y divide-slate-200">
              {principles.map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="flex gap-5 py-7 first:pt-0 last:pb-0">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-teal"><Icon className="h-5 w-5" /></div>
                  <div><p className="text-lg font-black">{title}</p><p className="mt-2 leading-relaxed text-slate-600">{description}</p></div>
                  <span className="ml-auto hidden pt-1 text-xs font-bold text-slate-300 sm:block">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-8 lg:pb-28">
          <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-navy px-7 py-14 text-center text-white sm:px-12 sm:py-20">
            <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full bg-teal/20 blur-[90px]" />
            <div className="absolute -bottom-32 -right-16 h-72 w-72 rounded-full bg-coral/20 blur-[90px]" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal">LET&apos;S BUILD</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">Have a business goal that needs the right digital solution?</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">Tell us what you&apos;re working towards. We&apos;ll help you work out what needs to be built and where to start.</p>
              <Link href="/#contact" className="group mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coral px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#f34f55]">
                Start a conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
