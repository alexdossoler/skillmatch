"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowRight, 
  DollarSign, 
  Clock, 
  Calendar,
  Shield,
  CheckCircle2,
  Wrench,
  Cpu,
  Car,
  Star
} from "lucide-react";

export default function BecomeProPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    zipCode: "",
  });

  const benefits = [
    {
      icon: DollarSign,
      title: "Earn $35-75/hour",
      description: "Keep 80% of every job. Get paid weekly via direct deposit.",
    },
    {
      icon: Calendar,
      title: "Flexible Schedule",
      description: "Work when you want. Set your own availability and zones.",
    },
    {
      icon: Clock,
      title: "Steady Work",
      description: "Jobs dispatched to you automatically. No hunting for leads.",
    },
    {
      icon: Shield,
      title: "We Handle the Rest",
      description: "Payments, scheduling, customer service - all handled for you.",
    },
  ];

  const categories = [
    { icon: Wrench, name: "Handyman", examples: "TV mounting, furniture assembly, repairs" },
    { icon: Cpu, name: "In-Home Tech", examples: "WiFi setup, smart home, computer help" },
    { icon: Car, name: "Mobile Mechanic", examples: "Battery, brakes, oil changes, diagnostics" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/pro-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit application");
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
          </nav>
          <Link href="/book">
            <Button variant="outline">Book a Service</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="h-4 w-4" />
            Now Hiring in Austin
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Earn Money Doing What You're Good At
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join SkillMatch as a Pro. Flexible hours, great pay, and jobs sent directly to you.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Join SkillMatch?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Services We Need</h2>
          <p className="text-center text-muted-foreground mb-12">
            We're looking for skilled pros in these categories
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <cat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground">{cat.examples}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Requirements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">Reliable transportation</p>
                  <p className="text-sm text-muted-foreground">Car, truck, or van to get to jobs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">Own tools</p>
                  <p className="text-sm text-muted-foreground">Basic tools for your service category</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">Smartphone</p>
                  <p className="text-sm text-muted-foreground">iPhone or Android for the Pro app</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">2+ years experience</p>
                  <p className="text-sm text-muted-foreground">In your service category</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">Pass background check</p>
                  <p className="text-sm text-muted-foreground">We run standard background checks</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium">Legal to work in US</p>
                  <p className="text-sm text-muted-foreground">Valid work authorization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-xl mx-auto px-4">
          {submitted ? (
            <Card>
              <CardContent className="pt-8 pb-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Application Received!</h2>
                <p className="text-muted-foreground mb-6">
                  Thanks for your interest in joining SkillMatch. We'll review your application and get back to you within 2-3 business days.
                </p>
                <Link href="/">
                  <Button variant="outline">Back to Home</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Apply to Become a Pro</CardTitle>
                <CardDescription>
                  Fill out this quick form and we'll be in touch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      required
                      placeholder="78701"
                      value={formData.zipCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, zipCode: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="skills">What services can you offer? *</Label>
                    <Input
                      id="skills"
                      required
                      placeholder="TV mounting, furniture assembly, WiFi setup..."
                      value={formData.skills}
                      onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Tell us about your experience</Label>
                    <Textarea
                      id="experience"
                      rows={3}
                      placeholder="Years of experience, certifications, etc."
                      value={formData.experience}
                      onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                    />
                  </div>
                  {error && (
                    <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                      {error}
                    </div>
                  )}
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Application"} 
                    {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 SkillMatch. All rights reserved.</p>
          <p className="mt-2">
            Questions? Call us at{" "}
            <a href="tel:+140723459863" className="text-primary font-medium">
              +1 (407) 234-59863
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
