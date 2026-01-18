"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function NewGigPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      description: formData.get("description"),
      skillId: formData.get("skillId"),
      type: formData.get("type"),
      budgetMin: formData.get("budgetMin") ? Number(formData.get("budgetMin")) : null,
      budgetMax: formData.get("budgetMax") ? Number(formData.get("budgetMax")) : null,
      isHourly: formData.get("isHourly") === "true",
      location: formData.get("location"),
    };

    try {
      const response = await fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const gig = await response.json();
        router.push(`/gigs/${gig.id}`);
      } else {
        alert("Failed to create gig");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <Link href="/gigs" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to gigs
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Post a New Gig</CardTitle>
            <CardDescription>
              Describe what you need help with and find the perfect person for the job.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Gig Title *</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g., Fix my Excel budget spreadsheet"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  Be specific about what you need
                </p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the task in detail. What needs to be done? Any specific requirements?"
                  rows={5}
                  required
                />
              </div>

              {/* Skill Category */}
              <div className="space-y-2">
                <Label htmlFor="skillId">Category *</Label>
                <select
                  id="skillId"
                  name="skillId"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select a category</option>
                  <optgroup label="Technology">
                    <option value="tech-web">Web Development</option>
                    <option value="tech-excel">Excel / Spreadsheets</option>
                    <option value="tech-support">Tech Support</option>
                  </optgroup>
                  <optgroup label="Creative">
                    <option value="creative-photo">Photography</option>
                    <option value="creative-video">Video Editing</option>
                    <option value="creative-design">Graphic Design</option>
                  </optgroup>
                  <optgroup label="Home Services">
                    <option value="home-handyman">Handyman</option>
                    <option value="home-cleaning">Cleaning</option>
                    <option value="home-moving">Moving Help</option>
                  </optgroup>
                  <optgroup label="Education">
                    <option value="edu-tutoring">Tutoring</option>
                    <option value="edu-language">Language Teaching</option>
                  </optgroup>
                  <optgroup label="Pet Care">
                    <option value="pet-walking">Dog Walking</option>
                    <option value="pet-training">Dog Training</option>
                    <option value="pet-sitting">Pet Sitting</option>
                  </optgroup>
                </select>
              </div>

              {/* Gig Type */}
              <div className="space-y-2">
                <Label>Gig Type *</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" value="REMOTE" defaultChecked />
                    <span>Remote</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" value="LOCAL" />
                    <span>Local / In-Person</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" value="HYBRID" />
                    <span>Hybrid</span>
                  </label>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location">Location (for local gigs)</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g., Brooklyn, NY"
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <Label>Budget</Label>
                <div className="flex gap-4 items-center">
                  <div className="flex-1">
                    <Input
                      name="budgetMin"
                      type="number"
                      placeholder="Min ($)"
                      min="0"
                    />
                  </div>
                  <span className="text-muted-foreground">to</span>
                  <div className="flex-1">
                    <Input
                      name="budgetMax"
                      type="number"
                      placeholder="Max ($)"
                      min="0"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input type="checkbox" id="isHourly" name="isHourly" value="true" />
                  <label htmlFor="isHourly" className="text-sm">This is an hourly rate</label>
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-4">
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Post Gig
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
