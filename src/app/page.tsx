import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Clock, 
  Shield, 
  DollarSign, 
  MapPin,
  Star,
  CheckCircle,
  Zap,
  Wrench,
  Monitor,
  Car
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-primary">SkillMatch</span>
              <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                2hr arrival
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/book" className="text-muted-foreground hover:text-foreground">
                Book Now
              </Link>
              <Link href="/become-pro" className="text-muted-foreground hover:text-foreground">
                Become a Pro
              </Link>
              <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground">
                How It Works
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/sign-in">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/book">
                <Button>Book Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Clock className="h-4 w-4" />
                Pro arrives within 2 hours — guaranteed
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Handyman. Tech Help. Auto Repair.
                <span className="text-primary"> At Your Door.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Book a verified pro in 60 seconds. Upfront pricing. No surprises. 
                We come to you — home, office, or roadside.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/book">
                  <Button size="lg" className="text-lg px-8 h-14">
                    Book a Pro Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/become-pro">
                  <Button size="lg" variant="outline" className="text-lg px-8 h-14">
                    Earn as a Pro
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/hero-pros.jpg" 
                  alt="SkillMatch professional service providers - handyman, tech support, and mechanic"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold">100% Verified</p>
                    <p className="text-sm text-muted-foreground">Background checked pros</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              <span>Background checked</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <span>4.9 average rating</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <span>Upfront pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>2-hour guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Lanes */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Three Ways We Help</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            On-site service at your location. Book in seconds, pro arrives within 2 hours.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Handyman */}
            <Link href="/book?lane=handyman" className="group">
              <div className="bg-card border rounded-2xl p-8 hover:border-primary hover:shadow-lg transition-all h-full">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Wrench className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Handyman</h3>
                <p className="text-muted-foreground mb-6">
                  TV mounting, furniture assembly, shelves, smart locks, and more. 
                  We bring the tools.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    TV Mount from $89
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Furniture Assembly from $79
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Smart Lock Install from $99
                  </li>
                </ul>
                <span className="text-primary font-medium group-hover:underline">
                  View all handyman services →
                </span>
              </div>
            </Link>

            {/* Tech Support */}
            <Link href="/book?lane=tech-support" className="group">
              <div className="bg-card border rounded-2xl p-8 hover:border-primary hover:shadow-lg transition-all h-full">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Monitor className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">In-Home Tech</h3>
                <p className="text-muted-foreground mb-6">
                  Wi-Fi fixes, smart home setup, new device help, computer tune-ups. 
                  We make it work.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Wi-Fi Troubleshoot from $89
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    iPhone Setup from $79
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Smart Home Setup from $89
                  </li>
                </ul>
                <span className="text-primary font-medium group-hover:underline">
                  View all tech services →
                </span>
              </div>
            </Link>

            {/* Mobile Mechanic */}
            <Link href="/book?lane=mobile-mechanic" className="group">
              <div className="bg-card border rounded-2xl p-8 hover:border-primary hover:shadow-lg transition-all h-full">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Car className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Mobile Mechanic</h3>
                <p className="text-muted-foreground mb-6">
                  Battery, brakes, diagnostics, belts, and more. We come to your 
                  driveway, office, or roadside.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Battery Replacement from $49
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Brake Service from $179
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Diagnostic Scan from $49
                  </li>
                </ul>
                <span className="text-primary font-medium group-hover:underline">
                  View all auto services →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Book in 60 Seconds</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="text-lg font-semibold mb-2">Pick Your Service</h3>
              <p className="text-muted-foreground text-sm">
                Choose from our menu of packaged services with clear pricing.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="text-lg font-semibold mb-2">Confirm Details</h3>
              <p className="text-muted-foreground text-sm">
                Answer a few questions & upload photos. Lock in scope to avoid surprises.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="text-lg font-semibold mb-2">Get Matched</h3>
              <p className="text-muted-foreground text-sm">
                A verified pro accepts your job. Track their arrival in real-time.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="text-lg font-semibold mb-2">Job Done</h3>
              <p className="text-muted-foreground text-sm">
                Pro completes the work with photos. Pay securely. Leave a review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Most Booked This Week</h2>
          <p className="text-center text-muted-foreground mb-12">Real jobs completed by our pros</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "📺", name: "TV Mount (Standard)", price: "$89", time: "~60 min", lane: "Handyman" },
              { icon: "📶", name: "Wi-Fi Troubleshoot", price: "$89", time: "~60 min", lane: "Tech" },
              { icon: "🔋", name: "Battery Replacement", price: "$49+", time: "~30 min", lane: "Auto" },
              { icon: "🪑", name: "Furniture Assembly", price: "$79+", time: "~60 min", lane: "Handyman" },
              { icon: "📱", name: "iPhone Setup", price: "$79", time: "~60 min", lane: "Tech" },
              { icon: "🔒", name: "Smart Lock Install", price: "$99", time: "~60 min", lane: "Handyman" },
              { icon: "🚗", name: "OBD2 Diagnostic", price: "$49", time: "~30 min", lane: "Auto" },
              { icon: "🖼️", name: "Picture Hanging", price: "$59", time: "~45 min", lane: "Handyman" },
            ].map((service, i) => (
              <Link key={i} href={`/book?service=${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-center gap-4 p-4 border rounded-xl hover:border-primary hover:bg-primary/5 transition-all">
                <span className="text-3xl">{service.icon}</span>
                <div className="flex-1">
                  <p className="font-medium">{service.name}</p>
                  <p className="text-sm text-muted-foreground">{service.time}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{service.price}</p>
                  <p className="text-xs text-muted-foreground">{service.lane}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/book">
              <Button size="lg">View All Services <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why People Trust Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border">
              <Shield className="h-10 w-10 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Verified Pros</h3>
              <p className="text-muted-foreground">
                Every pro passes ID verification and background checks before entering your home.
                We verify skills with practical assessments.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl border">
              <DollarSign className="h-10 w-10 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Upfront Pricing</h3>
              <p className="text-muted-foreground">
                See the exact price before you book. No hidden fees. Scope lock prevents 
                surprise charges. Add-ons require your approval.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl border">
              <Zap className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">2-Hour Guarantee</h3>
              <p className="text-muted-foreground">
                Book now and a pro arrives within 2 hours — or we give you $20 credit. 
                Track their arrival in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Pro CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skilled? Earn on Your Schedule.</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Handymen, technicians, and mechanics — set your own hours, keep 85% of every job, 
            and get paid instantly. We handle the customers, you do the work.
          </p>
          <Link href="/become-pro">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Apply to Be a Pro <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">SkillMatch</h4>
              <p className="text-sm text-muted-foreground">
                On-site services within 2 hours.<br />Handyman • Tech • Auto
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/book?lane=handyman">Handyman</Link></li>
                <li><Link href="/book?lane=tech-support">In-Home Tech</Link></li>
                <li><Link href="/book?lane=mobile-mechanic">Mobile Mechanic</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Pros</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/become-pro">Become a Pro</Link></li>
                <li><Link href="/pro-app">Pro App</Link></li>
                <li><Link href="/pro-resources">Resources</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/safety">Trust & Safety</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2026 SkillMatch. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
