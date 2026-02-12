// API utility functions for frontend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://easy-travels-backend.onrender.com/api';

export interface Destination {
  id: string;
  title: string;
  img: string;
  description: string;
  price: string;
  rating: number;
  duration: string;
  nights?: number;
  groupSize: string;
  about: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  itinerary: Itinerary[];
}

export interface Itinerary {
  id: string;
  day: number;
  title: string;
  description: string;
  image: string;
  activities: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface EnquiryData {
  customerName: string;
  email: string;
  phone: string;
  message?: string;
  destinationId?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Demo data for development when API is not available
const demoDestinations: Destination[] = [
  {
    id: 'dest1',
    title: 'Sunny Beach Resort',
    img: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=600&fit=crop',
    description: 'A beautiful beachfront resort with crystal clear waters and white sand beaches. Perfect for relaxation and water sports.',
    price: '25000',
    rating: 4.8,
    duration: '5D/4N',
    nights: 4,
    groupSize: '2-8',
    about: 'Experience paradise at our luxury beach resort with world-class amenities and stunning ocean views.',
    highlights: ['Beach Access', 'Water Sports', 'Spa Services', 'Ocean View Rooms'],
    included: ['Daily Breakfast', 'Airport Transfer', 'Beach Umbrella', 'Towel Service'],
    notIncluded: ['Airfare', 'Travel Insurance', 'Personal Expenses'],
    categoryId: 'cat1',
    category: {
      id: 'cat1',
      name: 'Beaches',
      slug: 'beaches'
    },
    itinerary: [
      {
        id: 'day1',
        day: 1,
        title: 'Arrival & Beach Day',
        description: 'Welcome to paradise! Check in, relax on beach, enjoy welcome dinner.',
        image: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=400&fit=crop',
        activities: ['Beach Walk', 'Swimming', 'Sunset Watching', 'Welcome Dinner']
      },
      {
        id: 'day2',
        day: 2,
        title: 'Water Sports Adventure',
        description: 'Full day of exciting water activities including snorkeling, jet skiing, and parasailing.',
        image: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=400&fit=crop',
        activities: ['Snorkeling', 'Jet Ski', 'Parasailing', 'Beach Volleyball', 'Lunch']
      },
      {
        id: 'day3',
        day: 3,
        title: 'Relaxation & Spa',
        description: 'Indulge in spa treatments and relaxation by the pool with ocean views.',
        image: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=400&fit=crop',
        activities: ['Spa Treatment', 'Pool Relaxation', 'Massage Therapy', 'Healthy Lunch']
      },
      {
        id: 'day4',
        day: 4,
        title: 'Departure Day',
        description: 'Final beach breakfast, souvenir shopping, and departure to airport.',
        image: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=400&fit=crop',
        activities: ['Breakfast', 'Souvenir Shopping', 'Check-out']
      }
    ]
  },
  {
    id: 'dest2',
    title: 'Mountain Peak Trek',
    img: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=600&fit=crop',
    description: 'Challenging mountain trek with breathtaking views and professional guides. Experience the thrill of high altitude.',
    price: '35000',
    rating: 4.9,
    duration: '7D/6N',
    nights: 6,
    groupSize: '4-12',
    about: 'Conquer majestic peaks with our expert guides and premium camping equipment.',
    highlights: ['Mountain Views', 'Professional Guide', 'Camping Equipment', 'Altitude Experience'],
    included: ['All Meals', 'Camping Gear', 'Guide Services', 'Porter Service'],
    notIncluded: ['Personal Clothing', 'Travel Insurance', 'Tips'],
    categoryId: 'cat2',
    category: {
      id: 'cat2',
      name: 'Mountains',
      slug: 'mountains'
    },
    itinerary: [
      {
        id: 'day1',
        day: 1,
        title: 'Base Camp Arrival',
        description: 'Arrive at base camp, meet your guide, and prepare for the trek.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Camp Setup', 'Guide Briefing', 'Equipment Check', 'Welcome Dinner']
      },
      {
        id: 'day2',
        day: 2,
        title: 'Summit Day',
        description: 'The big day! Early start, challenging climb to the summit with spectacular views.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Summit Attempt', 'Mountain Climbing', 'Peak Photography', 'Celebration Lunch']
      },
      {
        id: 'day3',
        day: 3,
        title: 'Descent Day',
        description: 'Begin descent back to base camp with beautiful valley views and rest stops.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Descent Hiking', 'Valley Views', 'Rest Stops', 'Camp Dinner']
      },
      {
        id: 'day4',
        day: 4,
        title: 'Departure',
        description: 'Final breakfast, certificate distribution, and farewell to mountain team.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Breakfast', 'Certificate Ceremony', 'Group Photo', 'Departure']
      }
    ]
  },
  {
    id: 'dest3',
    title: 'City Explorer Package',
    img: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=600&fit=crop',
    description: 'Comprehensive city tour with cultural experiences, local cuisine, and urban exploration.',
    price: '20000',
    rating: 4.7,
    duration: '4D/3N',
    nights: 3,
    groupSize: '2-6',
    about: 'Discover vibrant cities with our expert local guides and immersive cultural experiences.',
    highlights: ['City Tours', 'Museums', 'Local Cuisine', 'Shopping Districts'],
    included: ['Hotel Accommodation', 'City Tours', 'Museum Entry', 'Guide Services'],
    notIncluded: ['Personal Shopping', 'Evening Entertainment', 'Tips'],
    categoryId: 'cat3',
    category: {
      id: 'cat3',
      name: 'Cities',
      slug: 'cities'
    },
    itinerary: [
      {
        id: 'day1',
        day: 1,
        title: 'City Arrival & Orientation',
        description: 'Arrive in the city, check into hotel, and get oriented with welcome dinner.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Hotel Check-in', 'City Orientation', 'Welcome Dinner', 'Evening Walk']
      },
      {
        id: 'day2',
        day: 2,
        title: 'Cultural Exploration',
        description: 'Visit museums, historical sites, and experience local culture and traditions.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Museum Tours', 'Historical Sites', 'Cultural Shows', 'Local Lunch']
      },
      {
        id: 'day3',
        day: 3,
        title: 'Shopping & Leisure',
        description: 'Free time for shopping, exploring markets, and personal leisure activities.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Market Shopping', 'Souvenir Hunting', 'Cafe Hopping', 'Dinner Show']
      },
      {
        id: 'day4',
        day: 4,
        title: 'Departure Day',
        description: 'Final city breakfast, last-minute sightseeing, and airport transfer.',
        image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop',
        activities: ['Farewell Breakfast', 'Last Sightseeing', 'Airport Transfer']
      }
    ]
  }
];

const demoCategories: Category[] = [
  {
    id: 'cat1',
    name: 'Beaches',
    slug: 'beaches',
    description: 'Pristine beaches and crystal clear waters for perfect relaxation',
    image: 'https://images.unsplash.com/photo-1506905925346-56b1e46b7554?w=800&h=400&fit=crop'
  },
  {
    id: 'cat2',
    name: 'Mountains',
    slug: 'mountains',
    description: 'Majestic mountain ranges and challenging trekking adventures',
    image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop'
  },
  {
    id: 'cat3',
    name: 'Cities',
    slug: 'cities',
    description: 'Vibrant urban destinations with rich cultural experiences',
    image: 'https://images.unsplash.com/photo-1464821697019-f8bbcc01999?w=800&h=400&fit=crop'
  }
];

// API functions
export const api = {
  // Destinations
  async getDestinations(): Promise<Destination[]> {
    try {
      console.log('🔗 Fetching from:', API_BASE_URL);
      const response = await fetch(`${API_BASE_URL}/destinations`);
      console.log('📡 Response status:', response.status);
      if (!response.ok) throw new Error(`HTTP ${response.status}: Failed to fetch destinations`);
      return response.json();
    } catch (error) {
      console.log('❌ Error details:', error);
      return demoDestinations;
    }
  },

  async getDestinationById(id: string): Promise<Destination> {
    try {
      const response = await fetch(`${API_BASE_URL}/destinations/${id}`);
      if (!response.ok) throw new Error('Failed to fetch destination');
      return response.json();
    } catch (error) {
      const destination = demoDestinations.find(d => d.id === id);
      if (!destination) throw new Error('Destination not found');
      return destination;
    }
  },

  // Categories
  async getCategories(): Promise<Category[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      if (!response.ok) throw new Error('Failed to fetch categories');
      return response.json();
    } catch (error) {
      return demoCategories;
    }
  },

  async getCategoryById(id: string): Promise<Category> {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/${id}`);
      if (!response.ok) throw new Error('Failed to fetch category');
      return response.json();
    } catch (error) {
      const category = demoCategories.find(c => c.id === id);
      if (!category) throw new Error('Category not found');
      return category;
    }
  },

  // Enquiries
  async submitEnquiry(enquiryData: EnquiryData): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/enquiry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enquiryData),
    });
    if (!response.ok) throw new Error('Failed to submit enquiry');
  },

  // Contact Form
  async submitContactForm(contactData: ContactFormData): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    });
    if (!response.ok) throw new Error('Failed to submit contact form');
  },
};
