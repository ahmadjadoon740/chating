
import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Zenith Pro 16" Laptop',
    description: 'The definitive workstation for creative professionals. Engineered for maximum thermal efficiency and raw processing power.',
    price: 1899.99,
    category: Category.LAPTOPS,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewCount: 124,
    stockStatus: 'In Stock',
    specifications: { 
      'Processor': 'M3 Max 14-Core', 
      'Memory': '32GB Unified Storage', 
      'Storage': '1TB SSD Gen4', 
      'Display': '16.2" Liquid Retina XDR',
      'Battery': 'Up to 22 hours',
      'Weight': '4.7 lbs'
    },
    isNew: true
  },
  {
    id: '2',
    name: 'Nebula S26 Ultra',
    description: 'A revolutionary jump in mobile computing. Featuring our most advanced AI-integrated camera system and sapphire glass durability.',
    price: 1299.99,
    category: Category.SMARTPHONES,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewCount: 856,
    stockStatus: 'Low Stock',
    specifications: { 
      'Chipset': 'Snapdragon Gen 5', 
      'Screen': '6.8" Dynamic AMOLED 2X', 
      'Camera': '200MP Main / 50MP Zoom', 
      'Battery': '5000mAh 45W Charging',
      'Storage': '512GB UFS 4.0'
    },
    onSale: true
  },
  {
    id: '3',
    name: 'SonicWave ANC 2',
    description: 'Studio-grade acoustics with adaptive noise cancellation that reacts to your environment 50,000 times per second.',
    price: 349.99,
    category: Category.AUDIO,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewCount: 243,
    stockStatus: 'In Stock',
    specifications: { 
      'Drivers': '40mm Beryllium-coated', 
      'ANC': 'Triple-mic Hybrid Adaptive', 
      'Battery': '50 Hours (ANC On)', 
      'Connectivity': 'Bluetooth 5.4 / Hi-Res Audio'
    }
  },
  {
    id: '4',
    name: 'Orbit Watch Series 7',
    description: 'Precision health monitoring. From blood oxygen to advanced sleep coaching, your health is always in focus.',
    price: 449.99,
    category: Category.WEARABLES,
    image: 'https://images.unsplash.com/photo-1544117518-30dd5f2f9123?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewCount: 189,
    stockStatus: 'In Stock',
    specifications: { 
      'Material': 'Aerospace Titanium', 
      'Sensors': 'ECG, SpO2, Temp', 
      'Display': 'Always-on LTPO OLED', 
      'Waterproof': '100m Professional Grade'
    }
  },
  {
    id: '5',
    name: 'Lumina Home Hub 3',
    description: 'The brain of your smart home. Supports over 1,000 devices with local AI processing for maximum privacy.',
    price: 149.99,
    category: Category.HOME,
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewCount: 92,
    stockStatus: 'In Stock',
    specifications: { 
      'Protocols': 'Matter, Thread, Zigbee', 
      'Processor': 'Quad-core AI Engine', 
      'Audio': '360-degree Beamforming',
      'Security': 'End-to-end Local Encryption'
    }
  },
  {
    id: '6',
    name: 'Phantom RTX-G Desktop',
    description: 'The ultimate gaming powerhouse. Liquid cooled and overclocked for competitive edge in every frame.',
    price: 2999.99,
    category: Category.LAPTOPS,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviewCount: 45,
    stockStatus: 'In Stock',
    specifications: { 
      'GPU': 'RTX 5090 Ti 24GB', 
      'CPU': 'Intel i9-16900K', 
      'RAM': '64GB DDR6 8000MHz', 
      'Cooling': '360mm AIO Liquid Loop'
    },
    isNew: true
  }
];
