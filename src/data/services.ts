export interface Service {
    name: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    icon: string; // Could be a Lucide icon name or image path
    keywords: string[];
    features: string[];
}

export const SERVICES: Service[] = [
    {
        name: "Emergency Plumbing",
        slug: "emergency-plumbing",
        shortDescription: "24/7 rapid response for bursts, leaks, and overflows.",
        fullDescription: "When disaster strikes, you need a plumber fast. Our emergency team is on call 24/7 to handle burst pipes, severe leaks, sewage backups, and other urgent plumbing crises.",
        icon: "AlertTriangle",
        keywords: ["emergency plumber", "24 hour plumber", "urgent plumbing repair", "weekend plumber"],
        features: ["24/7 Availability", "Rapid Response", "Licensed Experts"]
    },
    {
        name: "Drain Cleaning",
        slug: "drain-cleaning",
        shortDescription: "Professional drain cleaning and clog removal.",
        fullDescription: "Consistent clogs? Slow drains? Our professional drain cleaning services use hydro-jetting and advanced augers to clear even the toughest blockages.",
        icon: "Droplets",
        keywords: ["drain cleaning", "clogged drain", "hydro jetting", "sewer line cleaning"],
        features: ["Video Inspection", "Hydro-Jetting", "Rooter Service"]
    },
    {
        name: "Water Heater Repair",
        slug: "water-heater-repair",
        shortDescription: "Repair and installation for tank and tankless heaters.",
        fullDescription: "No hot water? We repair and service all major brands of tank and tankless water heaters. Upgrade to a high-efficiency unit today.",
        icon: "Thermometer",
        keywords: ["water heater repair", "tankless water heater", "hot water heater installation"],
        features: ["Tankless Experts", "Same-Day Repair", "Energy Efficiency"]
    },
    {
        name: "Leak Detection",
        slug: "leak-detection",
        shortDescription: "Pinpoint hidden leaks before they cause damage.",
        fullDescription: "Hidden leaks can destroy your foundation and drive up water bills. We use advanced acoustic and thermal detection to find leaks without destroying your walls.",
        icon: "Search",
        keywords: ["leak detection", "slab leak repair", "water leak finder"],
        features: ["Non-Invasive", "Thermal Imaging", "Slab Leak Repair"]
    },
    {
        name: "Sump Pump Services",
        slug: "sump-pump-services",
        shortDescription: "Keep your basement dry with reliable sump pumps.",
        fullDescription: "Protect your home from flooding with our professional sump pump installation and maintenance services. Battery backups available.",
        icon: "Umbrella",
        keywords: ["sump pump repair", "basement waterproofing", "sump pump installation"],
        features: ["Battery Backup", "Flood Prevention", "Annual Maintenance"]
    }
];
