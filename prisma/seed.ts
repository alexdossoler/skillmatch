import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// On-site first: Handyman + In-Home Tech + Mobile Mechanic
// 2-hour arrival promise, one city launch

const skillCategories = [
  {
    name: "Handyman",
    slug: "handyman",
    icon: "🔧",
    skills: [
      { name: "TV Mount (Standard Drywall)", slug: "tv-mount-standard", duration: 60, basePrice: 89 },
      { name: "TV Mount (Brick/Fireplace)", slug: "tv-mount-fireplace", duration: 90, basePrice: 149 },
      { name: "Wire Conceal (Surface Raceway)", slug: "wire-conceal-surface", duration: 45, basePrice: 69 },
      { name: "Wire Conceal (In-Wall)", slug: "wire-conceal-inwall", duration: 90, basePrice: 129 },
      { name: "Furniture Assembly (Small)", slug: "furniture-assembly-small", duration: 60, basePrice: 79 },
      { name: "Furniture Assembly (Large)", slug: "furniture-assembly-large", duration: 120, basePrice: 149 },
      { name: "Curtain Rods / Blinds (Up to 2)", slug: "curtain-blinds", duration: 60, basePrice: 89 },
      { name: "Shelves (Up to 2)", slug: "shelves-install", duration: 60, basePrice: 89 },
      { name: "Picture Hanging (Up to 5)", slug: "picture-hanging", duration: 45, basePrice: 59 },
      { name: "Smart Lock / Doorbell Install", slug: "smart-lock-doorbell", duration: 60, basePrice: 99 },
      { name: "Minor Door Adjustments", slug: "door-adjustments", duration: 45, basePrice: 69 },
    ],
  },
  {
    name: "In-Home Tech Support",
    slug: "tech-support",
    icon: "💻",
    skills: [
      { name: "Wi-Fi Troubleshoot + Optimization", slug: "wifi-troubleshoot", duration: 60, basePrice: 89 },
      { name: "Printer Setup / Fix", slug: "printer-setup", duration: 45, basePrice: 69 },
      { name: "New iPhone Setup (For Parents)", slug: "iphone-setup", duration: 60, basePrice: 79 },
      { name: "Smart TV / Streaming Setup", slug: "smart-tv-setup", duration: 45, basePrice: 69 },
      { name: "Computer Tune-up (Basic)", slug: "computer-tuneup", duration: 60, basePrice: 89 },
      { name: "Email / Account Recovery", slug: "account-recovery", duration: 45, basePrice: 59 },
      { name: "Smart Home Device Setup", slug: "smart-home-setup", duration: 60, basePrice: 89 },
      { name: "Tech Cleanup (Cables/Router)", slug: "tech-cleanup", duration: 45, basePrice: 69 },
    ],
  },
  {
    name: "Mobile Mechanic",
    slug: "mobile-mechanic",
    icon: "🚗",
    skills: [
      { name: "No-Start Diagnostic", slug: "no-start-diagnostic", duration: 45, basePrice: 79 },
      { name: "Battery Replacement", slug: "battery-replacement", duration: 30, basePrice: 49 },
      { name: "Starter Replacement", slug: "starter-replacement", duration: 120, basePrice: 199 },
      { name: "Alternator Replacement", slug: "alternator-replacement", duration: 120, basePrice: 199 },
      { name: "Brake Pads & Rotors (Front)", slug: "brakes-front", duration: 90, basePrice: 179 },
      { name: "Brake Pads & Rotors (Rear)", slug: "brakes-rear", duration: 90, basePrice: 179 },
      { name: "Spark Plugs (4-Cylinder)", slug: "spark-plugs-4cyl", duration: 60, basePrice: 99 },
      { name: "Spark Plugs (V6)", slug: "spark-plugs-v6", duration: 90, basePrice: 149 },
      { name: "Serpentine Belt + Tensioner", slug: "serpentine-belt", duration: 60, basePrice: 129 },
      { name: "OBD2 Scan + Report", slug: "obd2-scan", duration: 30, basePrice: 49 },
      { name: "Cooling System Inspection", slug: "cooling-inspection", duration: 45, basePrice: 69 },
      { name: "Sensor Swap (MAF/O2)", slug: "sensor-swap", duration: 45, basePrice: 89 },
    ],
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.skill.deleteMany();
  await prisma.skillCategory.deleteMany();

  // Create skill categories and skills
  for (const category of skillCategories) {
    const createdCategory = await prisma.skillCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        name: category.name,
        slug: category.slug,
        icon: category.icon,
      },
    });

    for (const skill of category.skills) {
      await prisma.skill.upsert({
        where: { slug: skill.slug },
        update: {},
        create: {
          name: skill.name,
          slug: skill.slug,
          categoryId: createdCategory.id,
          basePrice: skill.basePrice,
          duration: skill.duration,
        },
      });
    }

    console.log(`✅ Created category: ${category.name} with ${category.skills.length} gig cards`);
  }

  console.log("🎉 Seeding complete! 3 lanes ready: Handyman, Tech Support, Mobile Mechanic");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
