"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  Search, 
  Calendar, 
  UserCheck, 
  Wrench, 
  CheckCircle2,
  Shield,
  Clock,
  DollarSign,
  Star
} from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Search,
      title: "1. Pick Your Service",
      description: "Browse our fixed-price services. Every job has a clear scope and price - no surprises.",
    },
    {
      icon: Calendar,
      title: "2. Book in 60 Seconds",
      description: "Answer a few questions, enter your address, and you're done. No phone tag, no waiting for quotes.",
    },
    {
      icon: UserCheck,
      title: "3. Pro Assigned in Minutes",
      description: "We match you with a vetted, background-checked pro who's available and nearby.",
    },
    {
      icon: Wrench,
      title: "4. Pro Arrives Within 2 Hours",
      description: "Track your pro's ETA via text. They arrive ready to work with all the tools needed.",
    },
    {
      icon: CheckCircle2,
      title: "5. Approve & Pay",
      description: "Pro completes the job, you verify with completion photos, and payment is processed. Done!",
    },
  ];

  const guarantees = [
    {
      icon: Clock,
      title: "2-Hour Arrival Guarantee",
      description: "If we're late, you get 20% off. No exceptions.",
    },
    {
      icon: DollarSign,
      title: "Fixed Pricing",
      description: "The price you see is the price you pay. Scope locked before work begins.",
    },
    {
      icon: Shield,
      title: "Vetted Pros",
      description: "Every pro is background-checked, insured, and rated by customers like you.",
    },
    {
      icon: Star,
      title: "Satisfaction Guaranteed",
      description: "Not happy? We'll make it right or refund your money.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            SkillMatch
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/book" className="text-muted-foreground hover:text-foreground">
              Services
            </Link>
            <Link href="/how-it-works" className="font-medium">
              How It Works
            </Link>
          </nav>
          <Link href="/book">
            <Button>Book Now</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            How SkillMatch Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From booking to completion in 5 simple steps. 
            No phone calls, no waiting, no surprises.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block pt-6">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Guarantees</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8">
            Book your first service and see why thousands trust SkillMatch.
          </p>
          <Link href="/book">
            <Button size="lg" className="px-8">
              Browse Services <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 SkillMatch. All rights reserved.</p>
          <p className="mt-2">
            Need help? Call us at{" "}
            <a href="tel:+140723459863" className="text-primary font-medium">
              +1 (407) 234-59863
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
