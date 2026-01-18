"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight,
  Clock,
  Shield,
  DollarSign,
  Users,
  Target,
  Heart,
  Zap
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Clock,
      title: "Speed",
      description: "2-hour arrival guarantee. We know your time is valuable.",
    },
    {
      icon: DollarSign,
      title: "Transparency",
      description: "Fixed prices, no surprises. What you see is what you pay.",
    },
    {
      icon: Shield,
      title: "Trust",
      description: "Every pro is vetted, background-checked, and insured.",
    },
    {
      icon: Heart,
      title: "Care",
      description: "We treat your home like our own. Satisfaction guaranteed.",
    },
  ];

  const stats = [
    { value: "10,000+", label: "Jobs Completed" },
    { value: "500+", label: "Vetted Pros" },
    { value: "4.9★", label: "Average Rating" },
    { value: "2hr", label: "Avg. Arrival Time" },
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
            <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground">
              How It Works
            </Link>
            <Link href="/about" className="font-medium">
              About
            </Link>
          </nav>
          <Link href="/book">
            <Button>Book Now</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Home Services, <span className="text-primary">Reimagined</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're building the future of on-demand home services. Fast, fair, and hassle-free.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Target className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wide">Our Mission</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">
                Make getting help at home as easy as ordering food
              </h2>
              <p className="text-muted-foreground mb-4">
                We started SkillMatch because we were tired of the old way: calling around for quotes, 
                waiting days for callbacks, and never knowing what the final bill would be.
              </p>
              <p className="text-muted-foreground">
                We believe you deserve fixed prices, fast service, and pros you can trust. 
                That's what we deliver, every single time.
              </p>
            </div>
            <div className="bg-muted rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What We Stand For</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values guide every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How We're Different</h2>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Zap className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">2-Hour Arrival Guarantee</h3>
                <p className="text-muted-foreground">
                  No more waiting days for someone to show up. Book now, pro arrives within 2 hours. 
                  If we're late, you get 20% off.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Fixed Pricing, Always</h3>
                <p className="text-muted-foreground">
                  We scope the job before the pro arrives. The price you see is the price you pay. 
                  Any additions require your approval with a separate quote.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Vetted Pros Only</h3>
                <p className="text-muted-foreground">
                  Every SkillMatch pro passes a background check, skills assessment, and maintains 
                  a high rating. We only work with the best.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Try It?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your first service and experience the SkillMatch difference.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/book">
              <Button size="lg" variant="secondary">
                Book a Service <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/become-pro">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Become a Pro
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 SkillMatch. All rights reserved.</p>
          <p className="mt-2">
            Austin, TX •{" "}
            <a href="tel:+140723459863" className="text-primary">
              +1 (407) 234-59863
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
