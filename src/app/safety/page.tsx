"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield,
  UserCheck,
  Lock,
  Phone,
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileCheck,
  BadgeCheck,
  HeartHandshake
} from "lucide-react";

export default function SafetyPage() {
  const proVetting = [
    {
      icon: FileCheck,
      title: "Background Checks",
      description: "Every pro undergoes a comprehensive background check before joining our platform.",
    },
    {
      icon: BadgeCheck,
      title: "Identity Verification",
      description: "Government ID verification ensures every pro is who they say they are.",
    },
    {
      icon: UserCheck,
      title: "Skills Assessment",
      description: "Pros must demonstrate proficiency in their service categories.",
    },
    {
      icon: Eye,
      title: "Ongoing Monitoring",
      description: "We continuously monitor ratings, reviews, and performance metrics.",
    },
  ];

  const customerProtections = [
    {
      title: "Insured Services",
      description: "All services are covered by our liability insurance for your peace of mind.",
    },
    {
      title: "Secure Payments",
      description: "Pay through the app only. Never pay a pro directly in cash.",
    },
    {
      title: "Photo Documentation",
      description: "Before and after photos document every job for your records.",
    },
    {
      title: "Satisfaction Guarantee",
      description: "Not happy? We'll send another pro or refund your money.",
    },
  ];

  const safetyTips = [
    "Only communicate through the SkillMatch app",
    "Never share personal financial information with pros",
    "Verify the pro's identity matches their profile photo",
    "Keep pets secured during service if needed",
    "Clear the work area before the pro arrives",
    "Review the scope of work before the pro begins",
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
            <Link href="/safety" className="font-medium">
              Safety
            </Link>
          </nav>
          <Link href="/book">
            <Button>Book Now</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Safety is Our Priority
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We've built multiple layers of protection to ensure every service is safe and secure.
          </p>
        </div>
      </section>

      {/* Pro Vetting */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How We Vet Our Pros</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every SkillMatch pro goes through a rigorous screening process before they can accept jobs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {proVetting.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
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

      {/* Customer Protections */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Customer Protections</h2>
            <p className="text-muted-foreground">
              Built-in safeguards to protect you every step of the way.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {customerProtections.map((item, index) => (
              <div key={index} className="flex gap-4 items-start bg-background p-6 rounded-xl">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-primary" />
                Safety Tips for Customers
              </CardTitle>
              <CardDescription>
                Follow these best practices for a smooth, safe experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {safetyTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Report an Issue */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="h-8 w-8 text-orange-600" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-semibold mb-2">Report a Safety Concern</h3>
                  <p className="text-muted-foreground mb-4">
                    If you ever feel unsafe or need to report an issue, contact us immediately. 
                    We take all reports seriously and respond quickly.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <Button asChild>
                      <a href="tel:+140723459863">
                        <Phone className="h-4 w-4 mr-2" />
                        Call: +1 (407) 234-59863
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="mailto:alexdossoler@gmail.com">
                        Email Safety Team
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-3 rounded-full">
            <Lock className="h-5 w-5" />
            <span className="font-medium">100% Secure Booking & Payment</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Your payment information is encrypted and never shared with pros.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 SkillMatch. All rights reserved.</p>
          <p className="mt-2">
            Safety Hotline:{" "}
            <a href="tel:+140723459863" className="text-primary font-medium">
              +1 (407) 234-59863
            </a>
            {" "}• Available 24/7
          </p>
        </div>
      </footer>
    </div>
  );
}
