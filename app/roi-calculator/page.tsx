import type { Metadata } from "next"
import { Bot, Building2, Stethoscope, UtensilsCrossed } from "lucide-react"
import SiteShell from "@/components/site/SiteShell"
import RoiCalculator from "@/components/calculator/RoiCalculator"
import { GetStartedSection, ProcessStepsSection } from "@/components/subpage-sections"
import { Divider, Hero, Section } from "@/components/ui/sections"
import "@/styles/calculator.css"

export const metadata: Metadata = {
  title: { absolute: "ROI Calculator | See What Missed Calls Cost You | Pacific Edge AI" },
  description:
    "Answer a few quick questions about your business and see, in real dollars, what Janice could recover from missed calls, no-shows, and unanswered messages. Free, tailored to your industry.",
  alternates: { canonical: "/roi-calculator" },
}

export default function Page() {
  return (
    <SiteShell>
      <div className="pe-sub">
        <Hero
          eyebrow="ROI Calculator · Vancouver, BC"
          title={<>See What You&apos;re<br /><span className="a">Leaving On The Table.</span></>}
          sub="Every missed call, no-show, and unanswered message costs you revenue. Answer a few quick questions and see, in real dollars, what Janice could recover for a business like yours."
        />

        <Divider />

        <Section id="calculator">
          <RoiCalculator id="roi" />
        </Section>

        <ProcessStepsSection
          eyebrow="How The Estimate Works"
          title={<>Grounded In <span className="a">Your Numbers.</span></>}
          lead="No magic multipliers. We use the values you give us and industry-typical recovery rates, then show the math so you can check every line."
          center
          steps={[
            { title: "You describe your week", body: "Your industry, average value, and how many calls or messages slip through in a typical week. Rough numbers are fine." },
            { title: "We apply a realistic recovery rate", body: "Janice doesn't catch every missed call. You control the recovery rate and margin, so the estimate reflects your business, not a generic average." },
            { title: "You see the dollars, live", body: "Monthly and yearly revenue recovered, items won back, and profit, all updating as you adjust the numbers." },
          ]}
        />

        <GetStartedSection
          title={<>See It Against<br /><span className="a">Your Real Numbers.</span></>}
          desc="On a free 15-minute call, we'll check this estimate against your actual call volume and show how Janice would recover it."
          action={<a href="https://cal.com/pacificedge" target="_blank" rel="noopener" className="btn-mint">Book a Free 15-Min Demo</a>}
          crossLinks={[
            { href: "/restaurants", icon: <UtensilsCrossed size={16} strokeWidth={1.8} />, label: "Restaurants" },
            { href: "/dental", icon: <Stethoscope size={16} strokeWidth={1.8} />, label: "Dental" },
            { href: "/ai-employee", icon: <Bot size={16} strokeWidth={1.8} />, label: "Meet Janice" },
            { href: "/industries", icon: <Building2 size={16} strokeWidth={1.8} />, label: "All industries" },
          ]}
        />
      </div>
    </SiteShell>
  )
}
