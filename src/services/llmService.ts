import OpenAI from "openai";

export interface TravelPreferences {
    destination: string;
    duration: number; // days
    date: string;
    interests: {
        nature: boolean;
        history: boolean;
        food: boolean;
    };
}

export interface Activity {
    time: string;
    title: string;
    description: string;
    type: 'nature' | 'history' | 'food' | 'other';
    locationName: string;
    googleMapsUrl: string;
    imageUrl: string;
    rating: number;
}

export interface ItineraryItem {
    day: number;
    activities: Activity[];
}

export interface TravelPlan {
    id: string;
    destination: string;
    duration: number;
    items: ItineraryItem[];
    theme?: string;
}

// Initialize OpenAI API
// Initialize with empty key if missing to allow build, but validate before usage
const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'MISSING_KEY',
    dangerouslyAllowBrowser: true // Required for client-side usage in Vite
});

// Since we cannot scrape Google Images directly from strict client-side (CORS),
// and user strictly has NO API Key.
// The best "free" source for photos of real places is Wikipedia API.
// It effectively gives the "encyclopedic" photo of the location.

const getWikiImage = async (query: string): Promise<string> => {
    try {
        // 1. Search for the page
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`;
        const searchRes = await fetch(searchUrl);
        const searchData = await searchRes.json();

        if (!searchData.query?.search?.length) return "";

        const pageTitle = searchData.query.search[0].title;

        // 2. Get main image from page
        const imgUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(pageTitle)}&prop=pageimages&format=json&pithumbsize=800&origin=*`;
        const imgRes = await fetch(imgUrl);
        const imgData = await imgRes.json();

        const pages = imgData.query?.pages;
        if (!pages) return "";

        const firstPageId = Object.keys(pages)[0];
        const source = pages[firstPageId]?.thumbnail?.source;

        return source || "";
    } catch (e) {
        console.warn("Wiki Image failed", e);
        return "";
    }
}

export const generateItinerary = async (prefs: TravelPreferences, language: string = 'en'): Promise<TravelPlan[]> => {
    // Check for API Key
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
        throw new Error("API Key Missing! Please add VITE_OPENAI_API_KEY to your .env file.");
    }


    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini", // Using a cost-effective, fast model
            messages: [
                {
                    role: "system",
                    content: "You are an expert travel assistant. You output ONLY valid JSON."
                },
                {
                    role: "user",
                    content: `
                    Create a ${prefs.duration}-day travel itinerary for ${prefs.destination}.
                    Language: ${language === 'tr' ? 'Turkish' : 'English'}.
                    
                    Travel Preferences:
                    - Interests: ${Object.entries(prefs.interests).filter(([_, v]) => v).map(([k]) => k).join(', ')}
                    - Date: ${prefs.date}
                    
                    Generate 3 DISTINCT optional itineraries (variations) based on different themes (e.g., Relaxed, Adventure, Cultural, Foodie).
                    
                    For EACH activity, provide:
                    - time (09:00 format)
                    - title
                    - description (max 2 sentences)
                    - type ('nature', 'history', 'food', 'other')
                    - locationName (Famous Landmark or Well-known Restaurant name. E.g. "Hagia Sophia", "Eiffel Tower")
                    - googleMapsUrl (Search URL)
                    - imageUrl (Leave empty "")
                    - rating (4.0-5.0)
                    
                    Output format (JSON Array of TravelPlan):
                    [
                      {
                        "id": "uuid",
                        "destination": "${prefs.destination}",
                        "duration": ${prefs.duration},
                        "theme": "Theme Name",
                        "items": [ { "day": 1, "activities": [...] } ]
                      }
                    ]
                    `
                }
            ],
            temperature: 0.7,
        });

        const text = response.choices[0].message.content || "[]";

        // Clean markdown if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const plans = JSON.parse(jsonStr) as TravelPlan[];

        // Enhance with Real Photos (Wiki + Fallback)
        // Note: This process happens in parallel for performance

        const enhancedPlans = await Promise.all(plans.map(async (p) => {
            const itemsWithPhotos = await Promise.all(p.items.map(async (item) => {
                const activitiesWithPhotos = await Promise.all(item.activities.map(async (activity) => {
                    let realImageUrl = "";

                    // 1. Try Wikipedia first (High chance for landmarks)
                    realImageUrl = await getWikiImage(activity.locationName);

                    // 2. If Wiki fails, fallback to highly realistic AI generation that mimics a photo
                    // This is the closest we can get to "Google Images" without an API Key or scraping bans
                    if (!realImageUrl) {
                        realImageUrl = `https://image.pollinations.ai/prompt/photograph of ${encodeURIComponent(activity.locationName)} in ${encodeURIComponent(p.destination)}, high quality, 4k, travel photography?width=800&height=600&nologo=true`;
                    }

                    return {
                        ...activity,
                        imageUrl: realImageUrl
                    };
                }));
                return { ...item, activities: activitiesWithPhotos };
            }));

            return {
                ...p,
                id: crypto.randomUUID(),
                items: itemsWithPhotos
            };
        }));

        return enhancedPlans;

    } catch (error: any) {
        console.error("OpenAI API Error:", error);
        throw new Error(`OpenAI Error: ${error.message || error.toString()}`);
    }
};
