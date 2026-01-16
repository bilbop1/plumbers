import type { City } from '../data/locations';
import type { Service } from '../data/services';

export const generateMetaTitle = (service: Service, city: City): string => {
    const variations = [
        `${service.name} in ${city.name}, LA | 24/7 North Shore Plumbing`,
        `Top-Rated ${service.name} ${city.name}, LA | Fast Response`,
        `${city.name} ${service.name} Experts | Licensed & Insured`,
        `Emergency ${service.name} Serving ${city.name} | Available Now`
    ];
    // Simple deterministic variation based on string lengths to allow "consistency" without randomness per build
    const index = (service.name.length + city.name.length) % variations.length;
    return variations[index];
};

export const generateMetaDescription = (service: Service, city: City): string => {
    return `Looking for ${service.name.toLowerCase()} in ${city.name}? We provide fast, reliable, and affordable plumbing services to ${city.zipCodes[0]} and surrounding areas in ${city.region}. Call now for a free estimate!`;
};

export const generateH1 = (service: Service, city: City): string => {
    return `${service.name} in ${city.name}, LA`;
};

export const generateFAQ = (service: Service, city: City) => {
    return [
        {
            question: `Do you offer ${service.name.toLowerCase()} in ${city.name}?`,
            answer: `Yes! We provide full-service ${service.name.toLowerCase()} to homeowners and businesses throughout ${city.name}, including zip codes ${city.zipCodes.join(", ")}.`
        },
        {
            question: `How quickly can you get to ${city.name}?`,
            answer: `Our technicians are locally based in the North Shore area. We typically arrive in ${city.name} within 45-60 minutes for emergency calls.`
        },
        {
            question: `Is your ${service.name.toLowerCase()} service licensed?`,
            answer: `Absolutely. We are fully licensed and insured to perform ${service.name.toLowerCase()} and all other plumbing work in ${city.region} and the state of Louisiana.`
        }
    ];
};
