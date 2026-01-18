"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Clock, 
  DollarSign, 
  MapPin, 
  Camera,
  CheckCircle,
  Info,
  Loader2,
  Shield,
  X,
  ImagePlus
} from "lucide-react";

// This would come from DB in real app
const SERVICE_DATA: Record<string, any> = {
  "tv-mount-standard": {
    name: "TV Mount (Standard Drywall)",
    category: "Handyman",
    basePrice: 89,
    duration: 60,
    description: "Professional TV mounting on standard drywall with basic cable management.",
    includes: [
      "Mount TV up to 65\" on drywall",
      "Basic cable concealment (surface)",
      "Level and secure installation",
      "Test all connections"
    ],
    excludes: [
      "In-wall cable routing (see Wire Conceal In-Wall)",
      "Brick/stone/fireplace mounting",
      "Mount not included - must be on-site"
    ],
    questions: [
      { id: "wall_type", label: "What type of wall?", type: "select", options: ["Drywall", "Plaster", "Other"], required: true },
      { id: "tv_size", label: "TV size (inches)?", type: "number", required: true },
      { id: "mount_ready", label: "Do you have the mount?", type: "select", options: ["Yes, I have it", "No, I need one (+$40)"], required: true },
      { id: "special_notes", label: "Any special requests?", type: "textarea", required: false },
    ]
  },
  "wifi-troubleshoot": {
    name: "Wi-Fi Troubleshoot + Optimization",
    category: "In-Home Tech",
    basePrice: 89,
    duration: 60,
    description: "Diagnose and fix Wi-Fi issues. Optimize router placement and settings.",
    includes: [
      "Diagnose connection issues",
      "Router configuration & optimization",
      "Speed test before/after",
      "Recommend upgrades if needed"
    ],
    excludes: [
      "ISP issues (we'll help you escalate)",
      "New equipment installation (separate service)",
      "Ethernet wiring"
    ],
    questions: [
      { id: "issue_type", label: "What's the main issue?", type: "select", options: ["Slow speeds", "Dropouts", "Dead zones", "Can't connect", "Other"], required: true },
      { id: "router_age", label: "How old is your router?", type: "select", options: ["Less than 1 year", "1-3 years", "3-5 years", "5+ years", "Not sure"], required: true },
      { id: "devices", label: "How many devices connect?", type: "number", required: true },
      { id: "special_notes", label: "Describe the issue", type: "textarea", required: false },
    ]
  },
  "battery-replacement": {
    name: "Battery Replacement",
    category: "Mobile Mechanic",
    basePrice: 49,
    duration: 30,
    description: "Replace your car battery on-site. We come to you.",
    includes: [
      "Test existing battery",
      "Remove old battery",
      "Install new battery",
      "Test starting system"
    ],
    excludes: [
      "Battery cost (you provide or add $80-150)",
      "Vehicles with battery in trunk/under seat (+$20)",
      "Hybrid/EV batteries"
    ],
    questions: [
      { id: "vehicle", label: "Year, Make, Model?", type: "text", required: true },
      { id: "has_battery", label: "Do you have a battery?", type: "select", options: ["Yes, I have one", "No, tech brings one (+$80-150)"], required: true },
      { id: "location_type", label: "Where is your vehicle?", type: "select", options: ["Driveway", "Parking lot", "Street", "Garage"], required: true },
      { id: "special_notes", label: "Any special access instructions?", type: "textarea", required: false },
    ]
  },
};

export default function ServiceBookingPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [address, setAddress] = useState("");
  const [unit, setUnit] = useState("");
  const [phone, setPhone] = useState("");
  const [accessInstructions, setAccessInstructions] = useState("");
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>([]);

  const service = SERVICE_DATA[params.slug] || {
    name: params.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    category: "Service",
    basePrice: 79,
    duration: 60,
    description: "Professional service at your location.",
    includes: ["Professional service", "All tools included", "Completion verification"],
    excludes: ["Parts/materials unless specified"],
    questions: [
      { id: "special_notes", label: "Describe what you need", type: "textarea", required: true },
    ]
  };

  const handleInputChange = (id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPhotos = Array.from(files).map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setPhotos(prev => [...prev, ...newPhotos].slice(0, 5)); // Max 5 photos
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError("");
    
    try {
      // First create the booking
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skillSlug: params.slug,
          formData,
          address,
          unit,
          phone,
          accessInstructions,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create booking");
      }

      // Upload photos if any
      if (photos.length > 0 && data.gigId) {
        const photoFormData = new FormData();
        photos.forEach(p => photoFormData.append("photos", p.file));
        photoFormData.append("gigId", data.gigId);

        await fetch("/api/upload", {
          method: "POST",
          body: photoFormData,
        });
      }

      // Redirect to confirmation with booking ID and gigId
      router.push(`/book/confirmation?id=${data.bookingId}&gigId=${data.gigId}`);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/book" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to services
          </Link>
          
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{service.category}</Badge>
            <Badge variant="outline" className="text-green-600 border-green-600">
              <Clock className="h-3 w-3 mr-1" /> 2hr arrival
            </Badge>
          </div>
          
          <h1 className="text-2xl font-bold">{service.name}</h1>
          <p className="text-muted-foreground mt-1">{service.description}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="md:col-span-2 space-y-6">
            {/* Step 1: Scope Details */}
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">1</span>
                    Tell us the details
                  </CardTitle>
                  <CardDescription>
                    Answer these questions so we can match you with the right pro.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {service.questions.map((q: any) => (
                    <div key={q.id} className="space-y-2">
                      <Label htmlFor={q.id}>
                        {q.label} {q.required && <span className="text-red-500">*</span>}
                      </Label>
                      {q.type === "text" && (
                        <Input
                          id={q.id}
                          value={formData[q.id] || ""}
                          onChange={(e) => handleInputChange(q.id, e.target.value)}
                          required={q.required}
                        />
                      )}
                      {q.type === "number" && (
                        <Input
                          id={q.id}
                          type="number"
                          value={formData[q.id] || ""}
                          onChange={(e) => handleInputChange(q.id, e.target.value)}
                          required={q.required}
                        />
                      )}
                      {q.type === "select" && (
                        <select
                          id={q.id}
                          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                          value={formData[q.id] || ""}
                          onChange={(e) => handleInputChange(q.id, e.target.value)}
                          required={q.required}
                        >
                          <option value="">Select...</option>
                          {q.options.map((opt: string) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      )}
                      {q.type === "textarea" && (
                        <Textarea
                          id={q.id}
                          value={formData[q.id] || ""}
                          onChange={(e) => handleInputChange(q.id, e.target.value)}
                          required={q.required}
                          rows={3}
                        />
                      )}
                    </div>
                  ))}

                  {/* Photo upload */}
                  <div className="space-y-2">
                    <Label>Upload photos (optional but helpful)</Label>
                    <p className="text-xs text-muted-foreground">Add up to 5 photos to help the pro understand the job</p>
                    
                    {/* Photo previews */}
                    {photos.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        {photos.map((photo, index) => (
                          <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                            <img 
                              src={photo.preview} 
                              alt={`Upload ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(index)}
                              className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white rounded-full p-1"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Upload button */}
                    {photos.length < 5 && (
                      <label className="block">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 cursor-pointer transition-colors">
                          <ImagePlus className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                          <p className="text-sm font-medium">
                            {photos.length === 0 ? "Click to upload photos" : "Add more photos"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {5 - photos.length} remaining
                          </p>
                        </div>
                      </label>
                    )}
                  </div>

                  <Button className="w-full" onClick={() => setStep(2)}>
                    Continue to Address
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">2</span>
                    Where should we come?
                  </CardTitle>
                  <CardDescription>
                    Enter the service address. Pro arrives within 2 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="address">Service Address *</Label>
                    <Input
                      id="address"
                      placeholder="123 Main St, City, State ZIP"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unit">Apt/Suite/Unit (optional)</Label>
                    <Input 
                      id="unit" 
                      placeholder="Apt 4B" 
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground">We'll text you updates about your pro's arrival</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="access">Access instructions (optional)</Label>
                    <Textarea
                      id="access"
                      placeholder="Gate code, parking info, which door to use..."
                      rows={2}
                      value={accessInstructions}
                      onChange={(e) => setAccessInstructions(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button className="flex-1" onClick={() => setStep(3)} disabled={!address || !phone}>
                      Continue to Confirm
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Confirm & Book */}
            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">3</span>
                    Confirm & Book
                  </CardTitle>
                  <CardDescription>
                    Review your booking details and scope lock.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Scope Lock */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-yellow-800">Scope Lock</h4>
                        <p className="text-sm text-yellow-700 mt-1">
                          This booking covers exactly what's listed below. Additional work requires 
                          your approval and will be quoted separately.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* What's included */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      What's Included
                    </h4>
                    <ul className="space-y-1 text-sm">
                      {service.includes.map((item: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What's NOT included */}
                  <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground">
                      Not Included (add-on if needed)
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {service.excludes.map((item: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Address confirmation */}
                  <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{address || "123 Main St, City, State 12345"}</p>
                      <p className="text-sm text-muted-foreground">Pro arrives within 2 hours</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button className="flex-1" onClick={handleSubmit} disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Finding a pro...
                        </>
                      ) : (
                        <>Book Now — ${service.basePrice}</>
                      )}
                    </Button>
                  </div>

                  {/* Error display */}
                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
                      {error}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Price Summary */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Price Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>{service.name}</span>
                  <span className="font-semibold">${service.basePrice}</span>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-green-600">${service.basePrice}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Charged after job completion
                  </p>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-green-600" />
                    <span>~{service.duration} min estimated</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>Background-checked pro</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span>No hidden fees</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust badges */}
            <div className="text-center text-xs text-muted-foreground">
              <p>🔒 Secure payment • 💬 24/7 support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
