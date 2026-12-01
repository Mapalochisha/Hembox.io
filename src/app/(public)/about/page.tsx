import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <Navbar />
      <main className="px-6 pb-24 pt-32 sm:pb-32 sm:pt-40">
        <article className="mx-auto max-w-[760px]">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">About HEMBOX Tech</h1>

          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Who are we?</h2>
            <p className="mt-5 text-lg leading-[1.8] text-slate-600">
              HEMBOX Tech is a Zambian technology company. We bring together the skills needed to build and support a business&apos;s digital presence, from its brand and website to the software and infrastructure behind its operations.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-10 sm:mt-14 sm:pt-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Why do we exist?</h2>
            <p className="mt-5 text-lg leading-[1.8] text-slate-600">
              Businesses should not have to navigate disconnected providers and tools just to establish and grow online. We exist to make useful, well-built technology more accessible to businesses in Zambia, with solutions that work together and make sense for the people using them.
            </p>
          </section>

          <section className="mt-12 border-t border-slate-200 pt-10 sm:mt-14 sm:pt-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What do we do?</h2>
            <p className="mt-5 text-lg leading-[1.8] text-slate-600">
              We create brand identities, design and develop business websites, build custom applications and digital systems, and provide the domains, hosting and infrastructure that support them. Whether a business needs one service or a more connected solution, we focus on practical work that helps it move forward.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  )
}
