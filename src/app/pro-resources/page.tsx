"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowRight,
  BookOpen,
  Video,
  FileText,
  HelpCircle,
  Download,
  Phone,
  MessageSquare,
  Shield,
  DollarSign,
  Clock,
  Star
} from "lucide-react";

export default function ProResourcesPage() {
  const guides = [
    {
      icon: BookOpen,
      title: "Getting Started Guide",
      description: "Everything you need to know to start taking jobs on SkillMatch.",
    },
    {
      icon: DollarSign,
      title: "Earnings & Payments",
      description: "How payments work, when you get paid, and maximizing your earnings.",
    },
    {
      icon: Clock,
      title: "Managing Your Schedule",
      description: "Set your availability, accept jobs, and manage your calendar.",
    },
    {
      icon: Star,
      title: "Getting 5-Star Reviews",
      description: "Tips from top-rated pros on delivering excellent service.",
    },
    {
      icon: Shield,
      title: "Safety Guidelines",
      description: "Best practices for staying safe on the job.",
    },
    {
      icon: FileText,
      title: "Policies & Standards",
      description: "Community guidelines and quality standards.",
    },
  ];

  const quickLinks = [
    { icon: Download, title: "Download Pro App", href: "#" },
    { icon: Video, title: "Training Videos", href: "#" },
    { icon: HelpCircle, title: "FAQs", href: "#" },
    { icon: MessageSquare, title: "Pro Community", href: "#" },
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
            <Link href="/become-pro" className="text-muted-foreground hover:text-foreground">
              Become a Pro
            </Link>
            <Link href="/pro-resources" className="font-medium">
              Pro Resources
            </Link>
          </nav>
          <Link href="/become-pro">
            <Button>Apply Now</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Pro Resources
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to succeed as a SkillMatch Pro. Guides, training, and support.
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {quickLinks.map((link, index) => (
              <Button key={index} variant="outline" asChild>
                <a href={link.href}>
                  <link.icon className="h-4 w-4 mr-2" />
                  {link.title}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Guides & Training</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <Card key={index} className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <guide.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="p-0 h-auto text-primary">
                    Read Guide <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
          <p className="text-muted-foreground mb-8">
            Our Pro Support team is here for you 7 days a week.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <a href="tel:+140723459863">
                <Phone className="h-4 w-4 mr-2" />
                Call Pro Support
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:alexdossoler@gmail.com">
                <MessageSquare className="h-4 w-4 mr-2" />
                Email Support
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            +1 (407) 234-59863 • Available 7am - 10pm daily
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Not a Pro Yet?</h2>
          <p className="text-muted-foreground mb-6">
            Join our network of skilled professionals and start earning.
          </p>
          <Link href="/become-pro">
            <Button size="lg">
              Apply to Become a Pro <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 SkillMatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
