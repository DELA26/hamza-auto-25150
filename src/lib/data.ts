export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  country: "China" | "Dubai" | "USA" | "Canada";
  condition: "New" | "Used";
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: string;
  engine: string;
  color: string;
  features: string[];
  images: string[];
  description: string;
  featured: boolean;
  inStock: boolean;
}

export interface Order {
  id: string;
  carId?: string;
  carName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: "Processing" | "Shipped" | "Arrived in Ghana" | "Ready for Pickup" | "Delivered";
  paymentStatus: "Pending" | "Deposit Paid" | "Fully Paid";
  totalPrice: number;
  amountPaid: number;
  createdAt: string;
  trackingId: string;
}

export interface CustomRequest {
  id: string;
  brand: string;
  model: string;
  budget: number;
  country: string;
  year: number;
  condition: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes: string;
  status: "New" | "Quoted" | "Accepted" | "Rejected";
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  carPurchased: string;
  avatar: string;
}

export const brands = [
  { name: "Jetour", logo: "🚗", tagline: "Official Distributor" },
  { name: "Changan", logo: "🚙", tagline: "Official Distributor" },
  { name: "Toyota", logo: "🚘", tagline: "Trusted Worldwide" },
  { name: "Honda", logo: "🏎️", tagline: "Reliability Redefined" },
  { name: "Mercedes-Benz", logo: "✨", tagline: "Luxury Performance" },
  { name: "BMW", logo: "💫", tagline: "Ultimate Driving" },
  { name: "Hyundai", logo: "🚐", tagline: "Innovation for All" },
  { name: "Nissan", logo: "⚡", tagline: "Innovation That Excites" },
];

export const countries = ["China", "Dubai", "USA", "Canada"] as const;

export const sampleCars: Car[] = [
  {
    id: "1",
    name: "Jetour Dashing",
    brand: "Jetour",
    model: "Dashing",
    year: 2025,
    price: 35000,
    country: "China",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "1.5L Turbo",
    color: "Pearl White",
    features: ["Panoramic Sunroof", "360° Camera", "Leather Seats", "Apple CarPlay", "Adaptive Cruise Control"],
    images: [
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
    ],
    description: "The Jetour Dashing combines cutting-edge technology with sleek design. Perfect for those who want premium features at an accessible price point.",
    featured: true,
    inStock: true,
  },
  {
    id: "2",
    name: "Changan UNI-V",
    brand: "Changan",
    model: "UNI-V",
    year: 2025,
    price: 28000,
    country: "China",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "1.5L Turbo",
    color: "Midnight Blue",
    features: ["Sport Mode", "Digital Cockpit", "Lane Assist", "Wireless Charging", "LED Matrix Lights"],
    images: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80",
    ],
    description: "The Changan UNI-V is a sporty sedan that delivers thrilling performance with futuristic design language.",
    featured: true,
    inStock: true,
  },
  {
    id: "3",
    name: "Toyota Land Cruiser 300",
    brand: "Toyota",
    model: "Land Cruiser 300",
    year: 2024,
    price: 85000,
    country: "Dubai",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Diesel",
    engine: "3.3L V6 Twin-Turbo",
    color: "Arctic White",
    features: ["4WD", "Multi-Terrain Select", "Premium Sound System", "Cooled Seats", "Heads-Up Display"],
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    ],
    description: "The legendary Land Cruiser 300 — unmatched off-road capability with luxury refinement.",
    featured: true,
    inStock: true,
  },
  {
    id: "4",
    name: "Honda CR-V",
    brand: "Honda",
    model: "CR-V",
    year: 2024,
    price: 38000,
    country: "USA",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Hybrid",
    engine: "2.0L Hybrid",
    color: "Canyon River Blue",
    features: ["Honda Sensing Suite", "Wireless Apple CarPlay", "Heated Seats", "Power Tailgate", "Bose Audio"],
    images: [
      "https://images.unsplash.com/photo-1568844293986-8d0400f4e027?w=800&q=80",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
    ],
    description: "The Honda CR-V Hybrid delivers exceptional fuel economy without compromising on space or comfort.",
    featured: true,
    inStock: true,
  },
  {
    id: "5",
    name: "Mercedes-Benz GLE 450",
    brand: "Mercedes-Benz",
    model: "GLE 450",
    year: 2024,
    price: 72000,
    country: "Canada",
    condition: "Used",
    mileage: 12000,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "3.0L Inline-6 Turbo",
    color: "Obsidian Black",
    features: ["AMG Line", "Burmester Sound", "Air Suspension", "MBUX Infotainment", "Night Package"],
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
      "https://images.unsplash.com/photo-1606611013016-969c19ba0c1e?w=800&q=80",
    ],
    description: "A pre-owned luxury SUV in pristine condition with low mileage and full service history.",
    featured: false,
    inStock: true,
  },
  {
    id: "6",
    name: "BMW X5 xDrive40i",
    brand: "BMW",
    model: "X5 xDrive40i",
    year: 2024,
    price: 68000,
    country: "USA",
    condition: "Used",
    mileage: 8500,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "3.0L Turbo I6",
    color: "Phytonic Blue",
    features: ["M Sport Package", "Panoramic Roof", "Gesture Control", "Harman Kardon Audio", "Driving Assistant Pro"],
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
    ],
    description: "The BMW X5 combines sporty dynamics with luxury comfort. Low-mileage with comprehensive warranty.",
    featured: false,
    inStock: true,
  },
  {
    id: "7",
    name: "Jetour X70 Plus",
    brand: "Jetour",
    model: "X70 Plus",
    year: 2025,
    price: 32000,
    country: "China",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "1.5L Turbo",
    color: "Titanium Grey",
    features: ["7 Seats", "Electric Tailgate", "Face Recognition", "360° Camera", "OTA Updates"],
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    ],
    description: "A spacious 7-seater SUV packed with technology, ideal for families who demand both space and sophistication.",
    featured: true,
    inStock: true,
  },
  {
    id: "8",
    name: "Toyota Camry XSE",
    brand: "Toyota",
    model: "Camry XSE",
    year: 2025,
    price: 36000,
    country: "USA",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Hybrid",
    engine: "2.5L Hybrid",
    color: "Supersonic Red",
    features: ["JBL Audio", "Panoramic Roof", "Dynamic Force Engine", "Toyota Safety Sense 3.0", "Qi Wireless Charging"],
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80",
    ],
    description: "The all-new Toyota Camry XSE — sportier, more efficient, and packed with the latest technology.",
    featured: true,
    inStock: true,
  },
  {
    id: "9",
    name: "Changan CS75 Plus",
    brand: "Changan",
    model: "CS75 Plus",
    year: 2025,
    price: 25000,
    country: "China",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "1.5L Turbo",
    color: "Stellar Silver",
    features: ["12.3\" Dual Screens", "Level 2 Autonomy", "Automatic Parking", "NFC Key", "PM2.5 Filter"],
    images: [
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    ],
    description: "The CS75 Plus redefines value with premium features, smart technology, and bold design.",
    featured: false,
    inStock: true,
  },
  {
    id: "10",
    name: "Hyundai Tucson N Line",
    brand: "Hyundai",
    model: "Tucson N Line",
    year: 2024,
    price: 42000,
    country: "Dubai",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "1.6L Turbo",
    color: "Shadow Grey",
    features: ["N Line Styling", "BOSE Premium Audio", "Bluelink Connected", "Smart Park Assist", "Ambient Lighting"],
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    ],
    description: "The Tucson N Line offers sporty aesthetics and advanced technology in a compact SUV package.",
    featured: false,
    inStock: true,
  },
  {
    id: "11",
    name: "Nissan Patrol V8",
    brand: "Nissan",
    model: "Patrol V8",
    year: 2024,
    price: 78000,
    country: "Dubai",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Petrol",
    engine: "5.6L V8",
    color: "Pearl White",
    features: ["Hydraulic Body Motion Control", "Intelligent Rear View Mirror", "13-speaker Bose Audio", "Quad Zone Climate", "Power Folding 3rd Row"],
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
      "https://images.unsplash.com/photo-1486326658851-ea0aea57d9c3?w=800&q=80",
    ],
    description: "The mighty Patrol V8 — commanding road presence with legendary off-road capability and luxury.",
    featured: false,
    inStock: true,
  },
  {
    id: "12",
    name: "Jetour T2",
    brand: "Jetour",
    model: "T2",
    year: 2025,
    price: 40000,
    country: "China",
    condition: "New",
    mileage: 0,
    transmission: "Automatic",
    fuelType: "Hybrid",
    engine: "1.5L PHEV",
    color: "Forest Green",
    features: ["Off-Road Mode", "Roof Tent Ready", "All-Terrain Tires", "Snorkel Kit", "Adventure Package"],
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
      "https://images.unsplash.com/photo-1546614042-7df3c8e21e39?w=800&q=80",
    ],
    description: "The Jetour T2 is built for adventure — a rugged plug-in hybrid SUV ready for any terrain.",
    featured: true,
    inStock: true,
  },
];

export const sampleTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Kofi Mensah",
    location: "Accra, Ghana",
    text: "Hamza Auto delivered my Toyota Land Cruiser from Dubai in just 4 weeks. The process was seamless and transparent. Highly recommend!",
    rating: 5,
    carPurchased: "Toyota Land Cruiser 300",
    avatar: "KM",
  },
  {
    id: "2",
    name: "Ama Asante",
    location: "Kumasi, Ghana",
    text: "I ordered a Jetour Dashing and the team kept me updated at every stage. Best car buying experience I've ever had.",
    rating: 5,
    carPurchased: "Jetour Dashing",
    avatar: "AA",
  },
  {
    id: "3",
    name: "Yaw Boateng",
    location: "Tema, Ghana",
    text: "The custom order process was incredibly easy. I got exactly the spec I wanted from the USA within my budget.",
    rating: 5,
    carPurchased: "Honda CR-V Hybrid",
    avatar: "YB",
  },
  {
    id: "4",
    name: "Efua Darko",
    location: "Takoradi, Ghana",
    text: "Professional, reliable, and trustworthy. Hamza Auto is the only dealer I'll ever use for imported cars.",
    rating: 5,
    carPurchased: "Changan UNI-V",
    avatar: "ED",
  },
];

export const sampleOrders: Order[] = [
  {
    id: "ORD-001",
    carId: "1",
    carName: "Jetour Dashing 2025",
    customerName: "Kofi Mensah",
    customerEmail: "kofi@example.com",
    customerPhone: "+233 24 123 4567",
    status: "Shipped",
    paymentStatus: "Fully Paid",
    totalPrice: 35000,
    amountPaid: 35000,
    createdAt: "2025-03-15",
    trackingId: "TRK-HA-2025-001",
  },
  {
    id: "ORD-002",
    carId: "3",
    carName: "Toyota Land Cruiser 300",
    customerName: "Ama Asante",
    customerEmail: "ama@example.com",
    customerPhone: "+233 20 987 6543",
    status: "Processing",
    paymentStatus: "Deposit Paid",
    totalPrice: 85000,
    amountPaid: 25500,
    createdAt: "2025-04-01",
    trackingId: "TRK-HA-2025-002",
  },
];

export function formatPrice(price: number, currency: "USD" | "GHS" = "USD"): string {
  if (currency === "GHS") {
    const rate = 14.5;
    return `GH₵ ${(price * rate).toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
  }
  return `$${price.toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
}
