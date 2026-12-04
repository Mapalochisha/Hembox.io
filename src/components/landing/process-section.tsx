"use client"

import { useAgency } from "@/components/providers/agency-provider"

const steps = [
  {
    number: "01",
    title: "Understand the work",
    description: "We start by learning how your business works, who you need to reach and what the project needs to achieve.",
  },
  {
    number: "02",
    title: "Plan the experience",
    description: "We map the key journeys and shape an interface that feels clear, fits your brand and is easy to use.",
  },
  {
    number: "03",
    title: "Build and test",
    description: "We develop the agreed solution, then test it across the devices and workflows it needs to support.",
  },
  {
    number: "04",
    title: "Launch and support",
    description: "Once everything is approved, we launch and hand over the work. Ongoing support can be arranged where the project needs it.",
  },
]

export function ProcessSection() {
  const { about_us_content } = useAgency()

  return (
    <section id="about" className="py-24 bg-navy text-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-[36px] sm:text-[48px] font-black tracking-tight leading-tight mb-6">
              How we bring your <br /> 
              <span className="text-teal">vision to life.</span>
            </h3>
            <p className="text-gray-400 text-[18px] leading-relaxed mb-8">
              {about_us_content || "A good project should feel clear from the first conversation to handover. We agree on the scope, keep you involved at key decisions and explain what happens next."}
            </p>
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-[32px] font-black text-teal">50+</p>
                <p className="text-[14px] text-gray-400 uppercase tracking-wider font-bold">Projects Done</p>
              </div>
              <div>
                <p className="text-[32px] font-black text-coral">99%</p>
                <p className="text-[14px] text-gray-400 uppercase tracking-wider font-bold">Happy Clients</p>
              </div>
              <div>
                <p className="text-[32px] font-black text-white">24/7</p>
                <p className="text-[14px] text-gray-400 uppercase tracking-wider font-bold">Support</p>
              </div>
            </div>
          </div>

          <div className="space-y-12 relative">
            <div className="absolute left-[27px] top-4 bottom-4 w-[2px] bg-white/10 hidden sm:block" />
            
            {steps.map((step, index) => (
              <div key={index} className="relative pl-0 sm:pl-16 group">
                <div className="hidden sm:grid absolute left-0 top-0 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 place-items-center z-10 group-hover:bg-teal group-hover:border-teal transition-all duration-300">
                  <span className="text-[18px] font-black group-hover:text-navy">{step.number}</span>
                </div>
                <h4 className="text-[22px] font-bold mb-2 flex items-center gap-4">
                  <span className="sm:hidden text-teal">{step.number}.</span>
                  {step.title}
                </h4>
                <p className="text-gray-400 leading-relaxed text-[16px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
