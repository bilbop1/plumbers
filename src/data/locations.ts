export interface City {
    name: string;
    slug: string;
    zipCodes: string[];
    coordinates: {
        lat: number;
        lng: number;
    };
    region: string; // e.g. "St. Tammany Parish"
    description?: string; // Short localized blurb
}

export const CITIES: City[] = [
    {
        name: "Covington",
        slug: "covington",
        zipCodes: ["70433", "70434", "70435"],
        coordinates: { lat: 30.4755, lng: -90.1009 },
        region: "St. Tammany Parish",
        description: "Serving the historic Covington area with rapid response times."
    },
    {
        name: "Mandeville",
        slug: "mandeville",
        zipCodes: ["70448", "70471"],
        coordinates: { lat: 30.3582, lng: -90.0965 },
        region: "St. Tammany Parish",
        description: "Expert plumbing services for Mandeville residents near the Lakefront."
    },
    {
        name: "Madisonville",
        slug: "madisonville",
        zipCodes: ["70447"],
        coordinates: { lat: 30.4074, lng: -90.1529 },
        region: "St. Tammany Parish",
        description: "Reliable emergency plumbing for Madisonville and the Tchefuncte River area."
    },
    {
        name: "Hammond",
        slug: "hammond",
        zipCodes: ["70401", "70403"],
        coordinates: { lat: 30.5044, lng: -90.4612 },
        region: "Tangipahoa Parish",
        description: "24/7 plumbing support for Hammond and the university area."
    },
    {
        name: "Ponchatoula",
        slug: "ponchatoula",
        zipCodes: ["70454"],
        coordinates: { lat: 30.4396, lng: -90.4418 },
        region: "Tangipahoa Parish",
        description: "Trusted local plumbers serving Ponchatoula and surrounding communities."
    },
    {
        name: "Slidell",
        slug: "slidell",
        zipCodes: ["70458", "70460", "70461"],
        coordinates: { lat: 30.2752, lng: -89.7812 },
        region: "St. Tammany Parish",
        description: "Fast emergency service for all of Slidell and the eastern North Shore."
    },
    {
        name: "Abita Springs",
        slug: "abita-springs",
        zipCodes: ["70420"],
        coordinates: { lat: 30.4800, lng: -90.0400 },
        region: "St. Tammany Parish",
        description: "Local plumbing experts dedicated to the Abita Springs community."
    },
    {
        name: "Folsom",
        slug: "folsom",
        zipCodes: ["70437"],
        coordinates: { lat: 30.6310, lng: -90.1830 },
        region: "St. Tammany Parish",
        description: "Rural and residential plumbing services for the Folsom area."
    }
];
