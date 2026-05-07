export type DurationType = "hourly" | "daily" | "weekly" | "monthly";

export interface Pricing {
  hourly?: number;
  daily?: number;
  weekly?: number;
  monthly?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  categoryId: string;
  pricing: Pricing;
  deposit: number;
  rating: number;
  reviewCount: number;
  images: string[];
  vendorId: string;
  vendorName: string;
  vendorAvatar: string;
  location: string;
  distance: number;
  available: boolean;
  specifications: string[];
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: any;
  count: number;
}

export interface Booking {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  vendorName: string;
  startDate: string;
  endDate: string;
  durationType: DurationType;
  durationValue: number;
  totalAmount: number;
  deposit: number;
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled";
  createdAt: string;
}

export interface ChatConversation {
  id: string;
  otherUserId: string;
  otherUserName: string;
  otherUserAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: "sent" | "delivered" | "read";
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: "booking" | "payment" | "chat" | "review" | "system";
  read: boolean;
  createdAt: string;
}

export interface VendorListing {
  id: string;
  name: string;
  category: string;
  pricing: Pricing;
  status: "active" | "inactive" | "pending";
  bookings: number;
  earnings: number;
  rating: number;
  image: string;
}

export const CATEGORIES: Category[] = [
  { id: "cranes", name: "Cranes", icon: "construct", image: require("../assets/images/cat_cranes.png"), count: 48 },
  { id: "generators", name: "Generators", icon: "flash", image: require("../assets/images/cat_generators.png"), count: 134 },
  { id: "ups", name: "UPS Systems", icon: "battery-charging", image: require("../assets/images/cat_generators.png"), count: 67 },
  { id: "dj", name: "DJ Systems", icon: "musical-notes", image: require("../assets/images/cat_dj.png"), count: 89 },
  { id: "events", name: "Event Equipment", icon: "flag", image: require("../assets/images/cat_lighting.png"), count: 212 },
  { id: "construction", name: "Machinery", icon: "settings", image: require("../assets/images/cat_cranes.png"), count: 76 },
  { id: "cameras", name: "Cameras", icon: "camera", image: require("../assets/images/cat_cameras.png"), count: 158 },
  { id: "bikes", name: "Bikes", icon: "bicycle", image: require("../assets/images/cat_bikes.png"), count: 243 },
  { id: "lighting", name: "Lighting", icon: "bulb", image: require("../assets/images/cat_lighting.png"), count: 97 },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "50T Mobile Crane",
    description: "Heavy-duty 50-ton mobile crane, ideal for construction sites, bridge work, and industrial lifting. Includes certified operator on request.",
    category: "Cranes",
    categoryId: "cranes",
    pricing: { daily: 8000, weekly: 48000, monthly: 160000 },
    deposit: 25000,
    rating: 4.8,
    reviewCount: 34,
    images: ["cat_cranes"],
    vendorId: "v1",
    vendorName: "BuildPro Rentals",
    vendorAvatar: "",
    location: "Andheri East, Mumbai",
    distance: 2.4,
    available: true,
    specifications: ["50 Ton Capacity", "30m Boom Length", "360° Rotation", "Certified Operator Available"],
    tags: ["heavy-lift", "construction", "certified"],
  },
  {
    id: "p2",
    name: "100 KVA Silent Generator",
    description: "Soundproof 100 KVA diesel generator with automatic voltage regulation. Perfect for events, construction sites, and backup power.",
    category: "Generators",
    categoryId: "generators",
    pricing: { hourly: 350, daily: 3500, weekly: 21000, monthly: 70000 },
    deposit: 10000,
    rating: 4.6,
    reviewCount: 89,
    images: ["cat_generators"],
    vendorId: "v2",
    vendorName: "PowerGen Solutions",
    vendorAvatar: "",
    location: "Powai, Mumbai",
    distance: 5.1,
    available: true,
    specifications: ["100 KVA", "Silent <75dB", "Auto Voltage Regulation", "Digital Display"],
    tags: ["silent", "events", "construction"],
  },
  {
    id: "p3",
    name: "Professional DJ System",
    description: "Complete DJ setup with Pioneer CDJ-3000 decks, DJM-900 mixer, 2x QSC K12.2 speakers, subwoofer. Setup and teardown included.",
    category: "DJ Systems",
    categoryId: "dj",
    pricing: { hourly: 1200, daily: 8000, weekly: 45000 },
    deposit: 15000,
    rating: 4.9,
    reviewCount: 56,
    images: ["cat_dj"],
    vendorId: "v3",
    vendorName: "BeatBox Events",
    vendorAvatar: "",
    location: "Bandra West, Mumbai",
    distance: 3.8,
    available: true,
    specifications: ["Pioneer CDJ-3000", "DJM-900 Mixer", "2x QSC K12.2", "18\" Subwoofer"],
    tags: ["events", "party", "professional"],
  },
  {
    id: "p4",
    name: "Canon EOS R5 Camera Kit",
    description: "Professional mirrorless camera with 45MP full-frame sensor. Kit includes 24-70mm f/2.8 lens, ND filters, 3 batteries, and hard case.",
    category: "Cameras",
    categoryId: "cameras",
    pricing: { hourly: 500, daily: 2500, weekly: 14000 },
    deposit: 8000,
    rating: 4.7,
    reviewCount: 112,
    images: ["cat_cameras"],
    vendorId: "v4",
    vendorName: "FramePerfect Studios",
    vendorAvatar: "",
    location: "Juhu, Mumbai",
    distance: 4.2,
    available: true,
    specifications: ["45MP Full Frame", "8K Video", "24-70mm f/2.8", "Dual Card Slots"],
    tags: ["photography", "video", "professional"],
  },
  {
    id: "p5",
    name: "Royal Enfield Thunderbird 350",
    description: "Well-maintained Royal Enfield with helmet and insurance included. Valid DL required. Ideal for city rides and short trips.",
    category: "Bikes",
    categoryId: "bikes",
    pricing: { hourly: 150, daily: 1200, weekly: 6500, monthly: 22000 },
    deposit: 5000,
    rating: 4.5,
    reviewCount: 203,
    images: ["cat_bikes"],
    vendorId: "v5",
    vendorName: "RideEasy Mumbai",
    vendorAvatar: "",
    location: "Dadar, Mumbai",
    distance: 1.6,
    available: true,
    specifications: ["350cc Engine", "Helmet Included", "Insurance Covered", "Valid DL Required"],
    tags: ["touring", "city", "adventure"],
  },
  {
    id: "p6",
    name: "Stage Lighting Truss Kit",
    description: "Full stage lighting rig with 12x LED par cans, 4x moving heads, fogger, controller and cables. Perfect for concerts and events.",
    category: "Lighting Systems",
    categoryId: "lighting",
    pricing: { daily: 5000, weekly: 28000 },
    deposit: 12000,
    rating: 4.8,
    reviewCount: 41,
    images: ["cat_lighting"],
    vendorId: "v3",
    vendorName: "BeatBox Events",
    vendorAvatar: "",
    location: "Andheri West, Mumbai",
    distance: 2.9,
    available: true,
    specifications: ["12x LED Par Cans", "4x Moving Heads", "DMX Controller", "Fogger Included"],
    tags: ["events", "concerts", "stage"],
  },
  {
    id: "p7",
    name: "JCB 3CX Backhoe Loader",
    description: "Fully maintained JCB 3CX with experienced operator. Available for excavation, trenching, and general construction work.",
    category: "Construction Machinery",
    categoryId: "construction",
    pricing: { daily: 6000, weekly: 36000, monthly: 120000 },
    deposit: 20000,
    rating: 4.6,
    reviewCount: 28,
    images: ["cat_cranes"],
    vendorId: "v1",
    vendorName: "BuildPro Rentals",
    vendorAvatar: "",
    location: "Thane, Mumbai",
    distance: 7.3,
    available: true,
    specifications: ["3CX Model", "Operator Included", "Excavation Ready", "All Terrain"],
    tags: ["excavation", "construction", "heavy"],
  },
  {
    id: "p8",
    name: "10 KVA Online UPS",
    description: "Industrial-grade 10 KVA online UPS with 2-hour backup. Perfect for server rooms, medical equipment, and sensitive electronics.",
    category: "UPS Systems",
    categoryId: "ups",
    pricing: { daily: 800, weekly: 4500, monthly: 15000 },
    deposit: 5000,
    rating: 4.4,
    reviewCount: 67,
    images: ["cat_generators"],
    vendorId: "v2",
    vendorName: "PowerGen Solutions",
    vendorAvatar: "",
    location: "Kurla, Mumbai",
    distance: 3.5,
    available: true,
    specifications: ["10 KVA Capacity", "2hr Battery Backup", "Pure Sine Wave", "LCD Display"],
    tags: ["power-backup", "server", "industrial"],
  },
];

export const MY_BOOKINGS: Booking[] = [
  {
    id: "b1",
    productId: "p3",
    productName: "Professional DJ System",
    productImage: "cat_dj",
    vendorName: "BeatBox Events",
    startDate: "2024-12-20",
    endDate: "2024-12-21",
    durationType: "daily",
    durationValue: 1,
    totalAmount: 8000,
    deposit: 15000,
    status: "confirmed",
    createdAt: "2024-12-15T10:30:00Z",
  },
  {
    id: "b2",
    productId: "p4",
    productName: "Canon EOS R5 Camera Kit",
    productImage: "cat_cameras",
    vendorName: "FramePerfect Studios",
    startDate: "2024-12-10",
    endDate: "2024-12-12",
    durationType: "daily",
    durationValue: 2,
    totalAmount: 5000,
    deposit: 8000,
    status: "completed",
    createdAt: "2024-12-08T14:00:00Z",
  },
  {
    id: "b3",
    productId: "p5",
    productName: "Royal Enfield Thunderbird 350",
    productImage: "cat_bikes",
    vendorName: "RideEasy Mumbai",
    startDate: "2024-12-25",
    endDate: "2024-12-27",
    durationType: "daily",
    durationValue: 2,
    totalAmount: 2400,
    deposit: 5000,
    status: "pending",
    createdAt: "2024-12-14T09:15:00Z",
  },
];

export const CONVERSATIONS: ChatConversation[] = [
  {
    id: "c1",
    otherUserId: "v3",
    otherUserName: "BeatBox Events",
    otherUserAvatar: "",
    lastMessage: "Yes, the DJ system includes setup and teardown.",
    lastMessageTime: "10:45 AM",
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: "c2",
    otherUserId: "v4",
    otherUserName: "FramePerfect Studios",
    otherUserAvatar: "",
    lastMessage: "Camera is available on 20th. Shall I confirm?",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: "c3",
    otherUserId: "v5",
    otherUserName: "RideEasy Mumbai",
    otherUserAvatar: "",
    lastMessage: "Please carry your original DL.",
    lastMessageTime: "Mon",
    unreadCount: 0,
    isOnline: true,
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Booking Confirmed",
    body: "Your booking for DJ System on Dec 20 has been confirmed.",
    type: "booking",
    read: false,
    createdAt: "2024-12-15T10:35:00Z",
  },
  {
    id: "n2",
    title: "Payment Received",
    body: "₹23,000 deposit received for DJ System booking #B001.",
    type: "payment",
    read: false,
    createdAt: "2024-12-15T10:30:00Z",
  },
  {
    id: "n3",
    title: "New Message",
    body: "BeatBox Events: Yes, the DJ system includes setup...",
    type: "chat",
    read: true,
    createdAt: "2024-12-14T15:20:00Z",
  },
  {
    id: "n4",
    title: "Review Request",
    body: "How was your Canon EOS R5 rental? Share your experience.",
    type: "review",
    read: true,
    createdAt: "2024-12-13T09:00:00Z",
  },
];

export const VENDOR_LISTINGS: VendorListing[] = [
  {
    id: "vl1",
    name: "Professional DJ System",
    category: "DJ Systems",
    pricing: { hourly: 1200, daily: 8000 },
    status: "active",
    bookings: 34,
    earnings: 272000,
    rating: 4.9,
    image: "cat_dj",
  },
  {
    id: "vl2",
    name: "Stage Lighting Truss Kit",
    category: "Lighting Systems",
    pricing: { daily: 5000 },
    status: "active",
    bookings: 18,
    earnings: 90000,
    rating: 4.8,
    image: "cat_lighting",
  },
  {
    id: "vl3",
    name: "Portable PA System",
    category: "Event Equipment",
    pricing: { daily: 3000, weekly: 16000 },
    status: "inactive",
    bookings: 12,
    earnings: 36000,
    rating: 4.6,
    image: "cat_dj",
  },
];

export const VENDOR_BOOKINGS: Booking[] = [
  {
    id: "vb1",
    productId: "vl1",
    productName: "Professional DJ System",
    productImage: "cat_dj",
    vendorName: "Rahul Sharma",
    startDate: "2024-12-20",
    endDate: "2024-12-21",
    durationType: "daily",
    durationValue: 1,
    totalAmount: 8000,
    deposit: 15000,
    status: "pending",
    createdAt: "2024-12-15T10:30:00Z",
  },
  {
    id: "vb2",
    productId: "vl2",
    productName: "Stage Lighting Truss Kit",
    productImage: "cat_lighting",
    vendorName: "Priya Events Co",
    startDate: "2024-12-22",
    endDate: "2024-12-24",
    durationType: "daily",
    durationValue: 2,
    totalAmount: 10000,
    deposit: 12000,
    status: "confirmed",
    createdAt: "2024-12-14T09:00:00Z",
  },
];

export const EARNINGS_DATA = [
  { month: "Jul", amount: 45000 },
  { month: "Aug", amount: 62000 },
  { month: "Sep", amount: 38000 },
  { month: "Oct", amount: 78000 },
  { month: "Nov", amount: 95000 },
  { month: "Dec", amount: 120000 },
];

export function getProductImage(key: string) {
  const map: Record<string, any> = {
    cat_cranes: require("../assets/images/cat_cranes.png"),
    cat_generators: require("../assets/images/cat_generators.png"),
    cat_dj: require("../assets/images/cat_dj.png"),
    cat_cameras: require("../assets/images/cat_cameras.png"),
    cat_bikes: require("../assets/images/cat_bikes.png"),
    cat_lighting: require("../assets/images/cat_lighting.png"),
  };
  return map[key] ?? require("../assets/images/hero_banner.png");
}

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getDurationLabel(type: DurationType): string {
  const labels: Record<DurationType, string> = {
    hourly: "/ hr",
    daily: "/ day",
    weekly: "/ week",
    monthly: "/ month",
  };
  return labels[type];
}
