import { Injectable, signal, computed, effect } from '@angular/core';

export interface Game {
  id: string;
  title: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  platforms: ('PS5' | 'PS4' | 'PSVR2' | 'PC')[];
  genres: string[];
  releaseDate: string;
  developer: string;
  publisher: string;
  coverImage: string;
  backgroundImage: string;
  screenshots: string[];
  featured?: boolean;
  trending?: boolean;
}

export interface CartItem {
  game: Game;
  quantity: number;
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Pre-populated catalog of top-tier PlayStation games
  private readonly gamesList: Game[] = [
    {
      id: 'spiderman-2',
      title: "Marvel's Spider-Man 2",
      tagline: 'Be Greater. Together.',
      description: 'Spider-Men Peter Parker and Miles Morales return for an exciting new adventure in the critically acclaimed franchise. Swing, jump and utilize the new Web Wings to travel across Marvel’s New York, quickly switching between Peter Parker and Miles Morales to experience different stories and epic new powers, as the iconic villain Venom threatens to destroy their lives, their city, and the ones they love.',
      price: 69.99,
      rating: 4.9,
      reviewsCount: 15420,
      platforms: ['PS5'],
      genres: ['Action', 'Adventure'],
      releaseDate: 'Oct 20, 2023',
      developer: 'Insomniac Games',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1608889175123-8ec330b86f84?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80'
      ],
      featured: true,
      trending: true
    },
    {
      id: 'god-of-war-ragnarok',
      title: 'God of War Ragnarök',
      tagline: 'Fimbulwinter approaches. The fate of the realms is in their hands.',
      description: 'Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go. Against a backdrop of Norse Realms torn asunder by the fury of the Aesir, they’ve been trying their utmost to undo the end times. But despite their best efforts, Fimbulwinter presses ahead. Witness the changing dynamic of the father-son relationship as they fight for survival.',
      price: 59.99,
      originalPrice: 69.99,
      rating: 4.8,
      reviewsCount: 22130,
      platforms: ['PS5', 'PS4'],
      genres: ['Action', 'RPG', 'Adventure'],
      releaseDate: 'Nov 9, 2022',
      developer: 'Santa Monica Studio',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=600&auto=format&fit=crop&q=80'
      ],
      featured: true,
      trending: true
    },
    {
      id: 'horizon-forbidden-west',
      title: 'Horizon Forbidden West',
      tagline: 'Explore distant lands, fight bigger and more awe-inspiring machines.',
      description: 'Join Aloy as she braves the Forbidden West – a majestic but dangerous frontier that conceals mysterious new threats. Explore distant lands, fight bigger and more awe-inspiring machines, and encounter astonishing new tribes as you return to the far-future, post-apocalyptic world of Horizon. The land is dying. Vicious storms and an unstoppable blight ravage the scattered remnants of humanity.',
      price: 49.99,
      rating: 4.7,
      reviewsCount: 9812,
      platforms: ['PS5', 'PS4'],
      genres: ['Action', 'RPG', 'Adventure'],
      releaseDate: 'Feb 18, 2022',
      developer: 'Guerrilla Games',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: true
    },
    {
      id: 'gran-turismo-7',
      title: 'Gran Turismo 7',
      tagline: 'The Real Driving Simulator.',
      description: 'Gran Turismo 7 brings together the very best features of the Real Driving Simulator. Whether you’re a competitive or casual racer, collector, tuner, livery designer or photographer – find your line with an astronomical collection of game modes including fan-favorites like GT Campaign, Arcade and Driving School.',
      price: 69.99,
      rating: 4.6,
      reviewsCount: 5410,
      platforms: ['PS5', 'PS4'],
      genres: ['Sports', 'Racing'],
      releaseDate: 'Mar 4, 2022',
      developer: 'Polyphony Digital',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: false
    },
    {
      id: 'ghost-of-tsushima',
      title: 'Ghost of Tsushima Director’s Cut',
      tagline: 'A Storm is Coming. Forge a New Path.',
      description: 'In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan and a massive Mongol invasion fleet led by the ruthless and cunning general, Khotun Khan. As the island burns in the wake of the first wave of the Mongol assault, courageous samurai warrior Jin Sakai stands resolute.',
      price: 59.99,
      originalPrice: 69.99,
      rating: 4.9,
      reviewsCount: 18740,
      platforms: ['PS5', 'PS4'],
      genres: ['Action', 'Adventure'],
      releaseDate: 'Aug 20, 2021',
      developer: 'Sucker Punch Productions',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80'
      ],
      featured: true,
      trending: true
    },
    {
      id: 'elden-ring',
      title: 'ELDEN RING',
      tagline: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring.',
      description: 'THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. In the Lands Between ruled by Queen Marika the Eternal, the Elden Ring, the source of the Erdtree, has been shattered. Marika’s offspring, demigods all, claimed the shards of the Elden Ring known as the Great Runes, and the mad taint of their newfound strength triggered a war: The Shattering.',
      price: 59.99,
      rating: 4.9,
      reviewsCount: 42390,
      platforms: ['PS5', 'PS4', 'PC'],
      genres: ['Action', 'RPG'],
      releaseDate: 'Feb 25, 2022',
      developer: 'FromSoftware',
      publisher: 'Bandai Namco Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: true
    },
    {
      id: 'the-last-of-us-part1',
      title: 'The Last of Us Part I',
      tagline: 'Endure and survive. Revisit the beloved game that started it all.',
      description: 'In a ravaged civilization, where infected and hardened survivors run rampant, Joel, a weary protagonist, is hired to smuggle 14-year-old Ellie out of a military quarantine zone. However, what starts as a small job soon transforms into a brutal cross-country journey. Experience the emotional storytelling and unforgettable characters of Joel and Ellie in The Last of Us, rebuilt from the ground up for the PS5 console.',
      price: 69.99,
      rating: 4.9,
      reviewsCount: 11200,
      platforms: ['PS5'],
      genres: ['Action', 'Adventure'],
      releaseDate: 'Sep 2, 2022',
      developer: 'Naughty Dog',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: false
    },
    {
      id: 'horizon-call-of-mountain',
      title: 'Horizon Call of the Mountain',
      tagline: 'Conquer colossal peaks, defeat fearsome machines in VR.',
      description: 'Conquer colossal peaks, defeat fearsome machines and uncover a hidden danger to the world of Horizon in the PlayStation VR2 Horizon Call of the Mountain. View the breathtaking natural world of Horizon in 360 degrees and interact with your surroundings using two PlayStation VR2 Sense controllers. Experience the sensations of height and wonder as you take in stunning views across the Carja and Nora homelands through the eyes of a new character, Ryas.',
      price: 59.99,
      rating: 4.5,
      reviewsCount: 2310,
      platforms: ['PS5', 'PSVR2'],
      genres: ['Action', 'Adventure'],
      releaseDate: 'Feb 22, 2023',
      developer: 'Guerrilla / Firesprite',
      publisher: 'Sony Interactive Entertainment',
      coverImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1622979135240-caa6648190b6?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: false
    },
    {
      id: 'cyberpunk-2077',
      title: 'Cyberpunk 2077: Ultimate Edition',
      tagline: 'Become a cyberpunk, an urban mercenary equipped with cybernetic enhancements.',
      description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a cyberpunk mercenary, and take on the most powerful forces of the city in a fight for glory and survival. The Ultimate Edition contains the base game and the critically acclaimed spy-thriller expansion Phantom Liberty.',
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.7,
      reviewsCount: 29850,
      platforms: ['PS5', 'PC'],
      genres: ['Action', 'RPG'],
      releaseDate: 'Dec 5, 2023',
      developer: 'CD PROJEKT RED',
      publisher: 'CD PROJEKT RED',
      coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: true
    },
    {
      id: 'ea-sports-fc-24',
      title: 'EA SPORTS FC 24',
      tagline: 'Welcome to the club. The most true-to-football experience ever.',
      description: 'EA SPORTS FC 24 welcomes you to the World’s Game: the most true-to-football experience ever with HyperMotionV, PlayStyles optimized by Opta, and a revolutionized Frostbite Engine. Build club legends and improve your players with the brand new Ultimate Team Evolutions, and welcome women’s footballers to the pitch alongside men as you craft your dream XI.',
      price: 29.99,
      originalPrice: 69.99,
      rating: 4.1,
      reviewsCount: 7850,
      platforms: ['PS5', 'PS4'],
      genres: ['Sports'],
      releaseDate: 'Sep 29, 2023',
      developer: 'EA Vancouver',
      publisher: 'Electronic Arts',
      coverImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=80',
      backgroundImage: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=1200&auto=format&fit=crop&q=80',
      screenshots: [
        'https://images.unsplash.com/photo-1579952362224-d92214b29053?w=600&auto=format&fit=crop&q=80'
      ],
      featured: false,
      trending: false
    }
  ];

  // Coupon promo codes available in the store
  private readonly availablePromos: PromoCode[] = [
    { code: 'PLAYSTATION20', discountPercentage: 20 },
    { code: 'PLUS10', discountPercentage: 10 }
  ];

  // Core signals for state management
  readonly games = signal<Game[]>(this.gamesList);
  readonly cartItems = signal<CartItem[]>([]);
  readonly wishlistItems = signal<Game[]>([]);
  readonly activePromoCode = signal<PromoCode | null>(null);

  // Computed signals
  readonly cartCount = computed(() => 
    this.cartItems().reduce((count, item) => count + item.quantity, 0)
  );

  readonly cartSubtotal = computed(() => 
    this.cartItems().reduce((total, item) => total + (item.game.price * item.quantity), 0)
  );

  readonly discountAmount = computed(() => {
    const promo = this.activePromoCode();
    if (!promo) return 0;
    return this.cartSubtotal() * (promo.discountPercentage / 100);
  });

  readonly cartTax = computed(() => {
    // 8% simulated sales tax
    return (this.cartSubtotal() - this.discountAmount()) * 0.08;
  });

  readonly cartTotal = computed(() => {
    const sub = this.cartSubtotal();
    const disc = this.discountAmount();
    const tax = this.cartTax();
    return Math.max(0, sub - disc + tax);
  });

  constructor() {
    // Load initial cart and wishlist from LocalStorage if available
    try {
      const savedCart = localStorage.getItem('ps_store_cart');
      if (savedCart) {
        this.cartItems.set(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Error loading cart from LocalStorage', e);
    }

    try {
      const savedWishlist = localStorage.getItem('ps_store_wishlist');
      if (savedWishlist) {
        this.wishlistItems.set(JSON.parse(savedWishlist));
      }
    } catch (e) {
      console.error('Error loading wishlist from LocalStorage', e);
    }

    // Effects to sync state with LocalStorage when signals change
    effect(() => {
      localStorage.setItem('ps_store_cart', JSON.stringify(this.cartItems()));
    });

    effect(() => {
      localStorage.setItem('ps_store_wishlist', JSON.stringify(this.wishlistItems()));
    });
  }

  // --- Cart Actions ---
  addToCart(game: Game, quantity = 1) {
    const items = this.cartItems();
    const existingIndex = items.findIndex(item => item.game.id === game.id);

    if (existingIndex > -1) {
      const updated = [...items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItems.set(updated);
    } else {
      this.cartItems.set([...items, { game, quantity }]);
    }
  }

  updateQuantity(gameId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(gameId);
      return;
    }
    
    const items = this.cartItems();
    const updated = items.map(item => 
      item.game.id === gameId ? { ...item, quantity } : item
    );
    this.cartItems.set(updated);
  }

  removeFromCart(gameId: string) {
    const updated = this.cartItems().filter(item => item.game.id !== gameId);
    this.cartItems.set(updated);
  }

  clearCart() {
    this.cartItems.set([]);
    this.activePromoCode.set(null);
  }

  isInCart(gameId: string): boolean {
    return this.cartItems().some(item => item.game.id === gameId);
  }

  // --- Promo Code Action ---
  applyPromo(code: string): boolean {
    const cleanCode = code.trim().toUpperCase();
    const promo = this.availablePromos.find(p => p.code === cleanCode);
    if (promo) {
      this.activePromoCode.set(promo);
      return true;
    }
    return false;
  }

  removePromo() {
    this.activePromoCode.set(null);
  }

  // --- Wishlist Actions ---
  toggleWishlist(game: Game) {
    const wishlist = this.wishlistItems();
    const exists = wishlist.some(item => item.id === game.id);
    if (exists) {
      this.wishlistItems.set(wishlist.filter(item => item.id !== game.id));
    } else {
      this.wishlistItems.set([...wishlist, game]);
    }
  }

  isInWishlist(gameId: string): boolean {
    return this.wishlistItems().some(item => item.id === gameId);
  }

  moveToCart(game: Game) {
    this.addToCart(game);
    this.wishlistItems.set(this.wishlistItems().filter(item => item.id !== game.id));
  }
}
