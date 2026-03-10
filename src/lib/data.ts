export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  sizes: number[];
  category: string;
  isFeatured: boolean;
  isNew?: boolean;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Air Jordan 1 Retro High",
    brand: "Nike",
    price: 180,
    originalPrice: 220,
    image: "https://images.unsplash.com/photo-1584735175315-9d5823ea25e5?auto=format&fit=crop&q=80&w=800",
    sizes: [7, 8, 9, 10, 11, 12],
    category: "High Top",
    isFeatured: true,
    isNew: true,
  },
  {
    id: "2",
    name: "Nike Air Max 97",
    brand: "Nike",
    price: 160,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800",
    sizes: [8, 9, 9.5, 10, 11],
    category: "Running",
    isFeatured: true,
  },
  {
    id: "3",
    name: "Air Force 1 '07",
    brand: "Nike",
    price: 110,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
    sizes: [7, 8, 8.5, 9, 10, 11, 12],
    category: "Low Top",
    isFeatured: true,
  },
  {
    id: "4",
    name: "Red October Run",
    brand: "Nike",
    price: 240,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    sizes: [9, 10, 11],
    category: "Limited",
    isFeatured: false,
    isNew: true,
  },
  {
    id: "5",
    name: "Classic White Legacy",
    brand: "Puma",
    price: 90,
    image: "https://images.unsplash.com/photo-1606890658317-7d14490b76fc?auto=format&fit=crop&q=80&w=800",
    sizes: [7, 8, 9, 10],
    category: "Low Top",
    isFeatured: false,
  },
  {
    id: "6",
    name: "RS-X Retro",
    brand: "Puma",
    price: 120,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800",
    sizes: [8, 9, 10, 11],
    category: "Chunky",
    isFeatured: true,
  },
  {
    id: "7",
    name: "Yeezy Boost 350 V2",
    brand: "Adidas",
    price: 230,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800",
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11],
    category: "Lifestyle",
    isFeatured: true,
    isNew: true,
  },
  {
    id: "8",
    name: "New Balance 550",
    brand: "New Balance",
    price: 110,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800",
    sizes: [7, 8, 9, 10, 11],
    category: "Low Top",
    isFeatured: false,
  }
];
