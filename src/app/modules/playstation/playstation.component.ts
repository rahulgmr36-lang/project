import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ConsoleModel {
  id: string;
  name: string;
  price: number;
  cpu: string;
  gpu: string;
  storage: string;
  output: string;
  fps: string;
  description: string;
  features: string[];
}

interface GameItem {
  id: string;
  title: string;
  developer: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  releaseDate: string;
  badge?: string;
  colorGrad: string; // Gradient color for beautiful abstract box art
  accentColor: string;
  details: string[];
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  type: 'console' | 'controller' | 'game';
  details?: string;
  quantity: number;
}

@Component({
  selector: 'app-playstation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './playstation.component.html',
  styleUrl: './playstation.component.scss'
})
export class PlaystationComponent {
  // --- SIGNALS STATE ---
  readonly activeConsole = signal<string>('pro');
  readonly controllerColor = signal<string>('white');
  readonly selectedCategory = signal<string>('All');
  readonly searchQuery = signal<string>('');
  readonly cart = signal<CartItem[]>([]);
  readonly isCartOpen = signal<boolean>(false);
  readonly activeGameDetails = signal<GameItem | null>(null);
  readonly billingCycle = signal<'monthly' | 'yearly'>('yearly');
  readonly activePlusTier = signal<string>('extra');
  readonly isOrderPlaced = signal<boolean>(false);
  readonly activeHotspot = signal<string>('haptic');
  readonly isMobileMenuOpen = signal<boolean>(false);

  // --- SMOOTH SCROLLING ---
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // --- DATABASES ---
  readonly consoles: ConsoleModel[] = [
    {
      id: 'standard',
      name: 'PlayStation®5 Standard',
      price: 499.99,
      cpu: 'x86-64-AMD Ryzen Zen 2, 8 Cores / 16 Threads @ 3.5GHz',
      gpu: 'AMD Radeon RDNA 2-based engine @ 2.23GHz, 10.3 TFLOPS',
      storage: '825GB Custom Ultra-Fast SSD (5.5GB/s)',
      output: '4K 120Hz TVs, 8K TVs, VRR support',
      fps: 'Up to 120 FPS',
      description: 'Experience lightning fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation® games.',
      features: ['Ultra-High Speed SSD', 'Integrated I/O', 'Ray Tracing', '4K-TV Gaming', 'Up to 120fps with 120Hz Output']
    },
    {
      id: 'digital',
      name: 'PlayStation®5 Digital Edition',
      price: 399.99,
      cpu: 'x86-64-AMD Ryzen Zen 2, 8 Cores / 16 Threads @ 3.5GHz',
      gpu: 'AMD Radeon RDNA 2-based engine @ 2.23GHz, 10.3 TFLOPS',
      storage: '825GB Custom Ultra-Fast SSD (5.5GB/s)',
      output: '4K 120Hz TVs, VRR support (No Disc Drive)',
      fps: 'Up to 120 FPS',
      description: 'The PS5® Digital Edition is an all-digital version of the PS5® console with no disc drive. Sign in to your account for PlayStation Network and go to PlayStation™Store to buy and download games.',
      features: ['All-Digital Model', 'Same Ultra-Fast SSD Performance', 'Tempest 3D AudioTech', 'Haptic Feedback', 'Adaptive Triggers']
    },
    {
      id: 'pro',
      name: 'PlayStation®5 Pro Ultimate',
      price: 699.99,
      cpu: 'x86-64-AMD Ryzen Zen 2, 8 Cores / 16 Threads @ 3.85GHz Boost',
      gpu: 'Upgraded GPU, 67% More Compute Units, 28% Faster RAM, 16.7 TFLOPS',
      storage: '2TB Custom Ultra-Fast SSD (Custom High-End I/O)',
      output: 'PlayStation Spectral Super Resolution (PSSR), 4K/8K 120Hz',
      fps: 'Solid 4K 120 FPS / 8K 60 FPS Boost',
      description: 'With the PlayStation®5 Pro console, the world’s greatest game creators can enhance their games with incredible features like advanced ray tracing, super sharp image clarity for your 4K TV, and high frame rate gameplay.',
      features: ['PlayStation® Spectral Super Resolution (PSSR)', 'Upgraded GPU & 67% More CUs', 'Advanced Ray Tracing', '2TB Custom High-Speed SSD', 'PS5® Pro Game Boost']
    }
  ];

  readonly controllerColors = [
    { id: 'white', name: 'Classic White', hex: '#E3E6E8', accent: '#00f0ff', imgColor: '#e1e5e8' },
    { id: 'black', name: 'Midnight Black', hex: '#1C1D21', accent: '#003791', imgColor: '#121214' },
    { id: 'red', name: 'Cosmic Red', hex: '#9E1C3F', accent: '#ff0055', imgColor: '#8a1131' },
    { id: 'blue', name: 'Starlight Blue', hex: '#3E92CC', accent: '#00ffff', imgColor: '#2b7fb8' },
    { id: 'pink', name: 'Nova Pink', hex: '#D6397D', accent: '#ff00bb', imgColor: '#bc2265' }
  ];

  readonly games: GameItem[] = [
    {
      id: 'spiderman2',
      title: "Marvel's Spider-Man 2",
      developer: 'Insomniac Games',
      category: 'Action',
      price: 69.99,
      rating: 4.9,
      description: 'Spider-Men Peter Parker and Miles Morales return for an exciting new adventure in the critically acclaimed Marvel’s Spider-Man franchise for PS5. Swing, jump and utilize the new Web Wings to travel across Marvel’s New York.',
      releaseDate: 'October 20, 2023',
      badge: 'Game of the Year Nominee',
      colorGrad: 'linear-gradient(135deg, #e52d27 0%, #b31010 100%)',
      accentColor: '#e52d27',
      details: ['Play as both Peter Parker and Miles Morales', 'Epic rogue gallery including Venom, Kraven, Lizard', 'Stunningly detailed expanded New York map', 'Instant fast travel and character swap']
    },
    {
      id: 'godofwar',
      title: 'God of War Ragnarök',
      developer: 'Santa Monica Studio',
      category: 'RPG',
      price: 59.99,
      rating: 4.9,
      description: 'Fimbulwinter is well underway. Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle that will end the world.',
      releaseDate: 'November 9, 2022',
      badge: 'Award Winner',
      colorGrad: 'linear-gradient(135deg, #1f4068 0%, #162447 100%)',
      accentColor: '#00f0ff',
      details: ['Master fully immersive visceral combat', 'Explore breathtaking mythical Norse realms', 'Deep emotional father-son story arc', 'Expansive Valhalla free rogue-lite DLC included']
    },
    {
      id: 'horizon',
      title: 'Horizon Forbidden West',
      developer: 'Guerrilla Games',
      category: 'Sci-Fi',
      price: 49.99,
      rating: 4.8,
      description: 'Join Aloy as she braves the Forbidden West – a majestic but dangerous frontier that conceals mysterious new threats. Explore distant lands, fight bigger and more awe-inspiring machines, and encounter astonishing new tribes.',
      releaseDate: 'February 18, 2022',
      badge: 'Best Visuals',
      colorGrad: 'linear-gradient(135deg, #00b4db 0%, #0083b0 100%)',
      accentColor: '#00ffcc',
      details: ['Stunning open-world action RPG wilderness', 'Incredible underwater exploration mechanics', 'Spectacular machine beast combat tools', 'Dynamic climbing and glider tools']
    },
    {
      id: 'gt7',
      title: 'Gran Turismo 7',
      developer: 'Polyphony Digital',
      category: 'Racing',
      price: 69.99,
      rating: 4.7,
      description: 'Whether you’re a competitive or casual racer, collector, tuner, livery designer, or photographer – find your line with an astounding collection of game modes including fan-favorites like GT Campaign, Arcade, and Driving School.',
      releaseDate: 'March 4, 2022',
      badge: 'Ultimate Realism',
      colorGrad: 'linear-gradient(135deg, #30336b 0%, #130cb7 100%)',
      accentColor: '#48dbfb',
      details: ['Over 400 cars reproduced with surgical precision', 'Dynamic weather conditions affecting driving physics', 'Stunning ray-traced automotive photorealism', 'Comprehensive livery customization suite']
    },
    {
      id: 'tlou1',
      title: 'The Last of Us Part I',
      developer: 'Naughty Dog',
      category: 'RPG',
      price: 69.99,
      rating: 4.9,
      description: 'In a ravaged civilization, where infected and hardened survivors run rampant, Joel, a weary protagonist, is hired to smuggle 14-year-old Ellie out of a military quarantine zone. However, what starts as a small job soon transforms into a brutal cross-country journey.',
      releaseDate: 'September 2, 2022',
      badge: 'Masterpiece Remake',
      colorGrad: 'linear-gradient(135deg, #2c3e50 0%, #0f2027 100%)',
      accentColor: '#10b981',
      details: ['Completely rebuilt for PS5 console hardware', 'Deep haptic feedback controller integration', 'Advanced 3D audio positional mapping', 'Unmatched facial animation fidelity']
    },
    {
      id: 'ghost',
      title: 'Ghost of Tsushima Director’s Cut',
      developer: 'Sucker Punch Productions',
      category: 'Action',
      price: 59.99,
      rating: 4.9,
      description: 'Uncover the hidden wonders of Tsushima in this open-world action adventure. Forge a new path and wage an unconventional war for the freedom of Tsushima, shedding samurai traditions to become the legendary Ghost.',
      releaseDate: 'August 20, 2021',
      badge: 'Must Play',
      colorGrad: 'linear-gradient(135deg, #111111 0%, #434343 100%)',
      accentColor: '#e0a899',
      details: ['Gorgeous, cinematic feudal Japan settings', 'Fluid and tactical katana combat stances', 'Includes the expansive Iki Island expansion', 'Stunning Kurosawa cinematic black-and-white mode']
    }
  ];

  readonly psPlusTiers = [
    {
      id: 'essential',
      name: 'PlayStation Plus Essential',
      monthly: 9.99,
      yearly: 79.99,
      features: [
        'Monthly Games (3-4 free games monthly)',
        'Online Multiplayer access',
        'Exclusive Discounts',
        'Cloud Storage for saved games',
        'Share Play support'
      ]
    },
    {
      id: 'extra',
      name: 'PlayStation Plus Extra',
      monthly: 14.99,
      yearly: 134.99,
      features: [
        'Everything in PlayStation Plus Essential',
        'Game Catalog (Up to 400 downloadable PS4 & PS5 games)',
        'Ubisoft+ Classics collection',
        'Exclusive monthly drops'
      ]
    },
    {
      id: 'deluxe',
      name: 'PlayStation Plus Deluxe',
      monthly: 17.99,
      yearly: 159.99,
      features: [
        'Everything in PlayStation Plus Extra',
        'Classics Catalog (Original PlayStation, PS2, PSP titles)',
        'Time-limited Game Trials',
        'Cloud Streaming for catalog games',
        'Sony Pictures Core streaming catalog'
      ]
    }
  ];

  // --- COMPUTED SIGNALS ---
  readonly filteredGames = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();

    return this.games.filter(game => {
      const matchesCategory = category === 'All' || game.category === category;
      const matchesQuery = query === '' || 
        game.title.toLowerCase().includes(query) || 
        game.developer.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  readonly selectedConsoleData = computed(() => {
    const id = this.activeConsole();
    return this.consoles.find(c => c.id === id) || this.consoles[2];
  });

  readonly selectedControllerColorData = computed(() => {
    const id = this.controllerColor();
    return this.controllerColors.find(c => c.id === id) || this.controllerColors[0];
  });

  readonly cartTotal = computed(() => {
    return this.cart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  readonly cartCount = computed(() => {
    return this.cart().reduce((sum, item) => sum + item.quantity, 0);
  });

  // --- CONTROLLER SWATCHES ---
  selectControllerColor(colorId: string) {
    this.controllerColor.set(colorId);
  }

  // --- CONSOLE SWATCHES ---
  selectConsole(consoleId: string) {
    this.activeConsole.set(consoleId);
  }

  // --- GAME CATEGORIES ---
  setCategory(categoryName: string) {
    this.selectedCategory.set(categoryName);
  }

  // --- SHOPPING CART LOGIC ---
  addToCart(item: any, type: 'console' | 'controller' | 'game') {
    const currentCart = [...this.cart()];
    
    // Create unique ID depending on item specifications
    let itemId = item.id;
    let displayName = item.title || item.name;
    let detailString = '';

    if (type === 'controller') {
      itemId = `controller-${item.id}`;
      displayName = `DualSense™ Wireless Controller - ${item.name}`;
      detailString = `Color: ${item.name}`;
    } else if (type === 'console') {
      itemId = `console-${item.id}`;
      detailString = `Model: ${item.name.replace('PlayStation®5 ', '')}`;
    }

    const existingItemIndex = currentCart.findIndex(cartItem => cartItem.id === itemId);

    if (existingItemIndex > -1) {
      currentCart[existingItemIndex].quantity += 1;
    } else {
      currentCart.push({
        id: itemId,
        name: displayName,
        price: item.price,
        type: type,
        details: detailString,
        quantity: 1
      });
    }

    this.cart.set(currentCart);
    this.isCartOpen.set(true); // Open the drawer so the user sees their cart
  }

  removeFromCart(index: number) {
    const currentCart = [...this.cart()];
    currentCart.splice(index, 1);
    this.cart.set(currentCart);
  }

  updateQuantity(index: number, change: number) {
    const currentCart = [...this.cart()];
    const item = currentCart[index];
    const newQty = item.quantity + change;

    if (newQty <= 0) {
      currentCart.splice(index, 1);
    } else {
      item.quantity = newQty;
    }

    this.cart.set(currentCart);
  }

  toggleCart() {
    this.isCartOpen.update(val => !val);
  }

  clearCart() {
    this.cart.set([]);
  }

  checkout() {
    if (this.cart().length === 0) return;
    this.isOrderPlaced.set(true);
    setTimeout(() => {
      this.clearCart();
      this.isOrderPlaced.set(false);
      this.isCartOpen.set(false);
    }, 4000);
  }

  // --- GAME QUICK VIEW MODAL ---
  openGameDetails(game: GameItem) {
    this.activeGameDetails.set(game);
  }

  closeGameDetails() {
    this.activeGameDetails.set(null);
  }

  // --- PLAYSTATION PLUS CALCULATOR ---
  toggleBilling() {
    this.billingCycle.update(c => c === 'monthly' ? 'yearly' : 'monthly');
  }

  getPlusPrice(tier: any): number {
    return this.billingCycle() === 'monthly' ? tier.monthly : tier.yearly;
  }

  getPlusPeriodText(): string {
    return this.billingCycle() === 'monthly' ? '/ month' : '/ year';
  }

  selectPlusTier(tierId: string) {
    this.activePlusTier.set(tierId);
  }

  addPlusToCart(tier: any) {
    const price = this.getPlusPrice(tier);
    const billingText = this.billingCycle() === 'monthly' ? 'Monthly' : 'Annual';
    const itemId = `psplus-${tier.id}-${this.billingCycle()}`;
    const displayName = `${tier.name} - ${billingText}`;
    
    const currentCart = [...this.cart()];
    const existingIndex = currentCart.findIndex(item => item.id === itemId);

    if (existingIndex > -1) {
      currentCart[existingIndex].quantity += 1;
    } else {
      currentCart.push({
        id: itemId,
        name: displayName,
        price: price,
        type: 'game', // Treats subscription as game type in checkout
        details: `Plan: ${billingText} Billing`,
        quantity: 1
      });
    }

    this.cart.set(currentCart);
    this.isCartOpen.set(true);
  }
}
