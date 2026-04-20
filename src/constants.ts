export const NAV_LINKS = [
  { name: "Home", id: "home" },
  { name: "Sweets", id: "menu" },
  { name: "Services", id: "daily" },
  { name: "Heritage", id: "story" },
  { name: "Signature", id: "best" },
  { name: "Journal", id: "blog" },
];

export const BRAND_INFO = {
  name: "Kamdhenu Sweets",
  tagline: "Redefining Bengali Sweets since 1997!",
  since: "1997",
  founder: "Shri Gautam Ghosh",
  mission: "To treat the people of Kolkata to the opulence of Bengali culture and tradition through the rich taste of Bengali sweets.",
  storyTitle: "Our Journey from a Humble Hearth",
  storyLong: "Established in the year 1997, Kamdhenu’s Sweets started its journey in a humble 150sqft shop at Baghajatin in south Kolkata. Our founder Shri Gautam Ghosh began his journey with a vision to celebrate Bengali tradition. Due to his commitment to quality, we expanded to our flagship store at Baghajatin More within three years. By 2010, we had 8 outlets across Kolkata. Presently, we have 15 outlets serving thousands to the authentic beauty of Bengali sweet culture and heritage.",
  address: "Baghajatin More, Kolkata, West Bengal 700032",
  phone: "+91 33 2425 0000",
  email: "hello@kamdhenusweets.co.in",
};

export const STORY_V2 = [
  {
    id: 'inception',
    subtitle: 'INCEPTION',
    title: 'Redefining Bengali Sweets since 1997!',
    content: "Established in the year 1997, Kamdhenu's Sweets started its journey in a humble 150sqft shop at Baghajatin in south Kolkata. Our founder Shri Gautam Ghosh began his journey with a vision to treat the people of Kolkata to the opulence of Bengali culture and tradition through the rich taste of Bengali sweets. Due to his commitment to the rich quality and authentic taste, people started to frequent his shop and soon became Kamdhenu's patrons.\n\nWithin the next three years, he felt it necessary to expand his endeavour to his second shop at Baghajatin More which is now the flagship store of our brand. After this expansion there was no turning back, by 2010 we had 8 outlets at various locations in Kolkata. \n\nPresently, we have 15 outlets in Kolkata, serving thousands of people of various cultures to the authentic beauty of Bengali sweet culture and heritage.",
    image: "https://kamdhenusweets.co.in/wp-content/uploads/2024/06/imahhss.jpg", // Hand-pulled rickshaw photo
  },
  {
    id: 'craft',
    title: 'Recreating the magic of Kachapak',
    content: "We are known for our craftsmanship in the making of authentic bengali kachapak mishti. The art of creating these soft delicate sandesh needs decades of experience and expertise.",
    image: "https://c.ndtvimg.com/2025-08/1222o4nk_food_295x200_08_August_25.jpg", // Authentic Indian Sweets from NDTV
  },
  {
    id: 'diversity',
    title: 'Diversity that is bound to delight',
    content: "With a product repertoire of more than hundred, our box of mishti is a sweet harmony for your tastebuds. From scrumptious Gulab Jamun made from our homemade ghee to mouth-watering soft Rossogolla, we bring you the familiar feeling of every festivity and tradition through our offerings.",
    image: "https://kamdhenusweets.co.in/wp-content/uploads/2024/06/retro-tram-hand-drawn-sketch-illustration_666729-988-1024x981.jpg", // Kolkata tram vibe
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    content: "Our wide range of sweets and savouries are not only about its taste and recipe, but also about the ingredient used. Made from handpicked ingredients in a kitchen equipped with world class machineries and facilities, our products are passed through several quality control tests so that the product that reaches your plate is completely pure and hygienic. We take immense pride in building a state-of-the-art factory where most of our products are made without human touch.",
  },
  {
    id: 'aim',
    title: 'Our Aim',
    content: "In the upcoming years we want to craft high-quality products with extended shelf life for a global reach.",
  }
];

export const SERVICES = [
  {
    title: "Corporate Gifting",
    description: "Elegant sweet boxes customized for your corporate events and festivals.",
    icon: "ChefHat",
  },
  {
    title: "Fresh Delivery",
    description: "Same-day delivery across Kolkata to ensure peak freshness and taste.",
    icon: "ShoppingBag",
  },
  {
    title: "Bulk Orders",
    description: "Expert handling of large orders for weddings and family celebrations.",
    icon: "Utensils",
  },
];

export const MENU_CATEGORIES = ["All", "Sweets", "Snacks", "Bakery", "Gifting"];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Classic Rosogolla",
    description: "Spongy, soft cottage cheese balls dipped in light sugar syrup.",
    price: "₹180",
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/71DSqz9L3pL._AC_UF350,350_QL50_.jpg",
    category: "Sweets",
    isBest: true,
  },
  {
    id: 2,
    name: "Baked Sandesh",
    description: "Traditional chhena sandesh with a modern baked caramel finish.",
    price: "₹240",
    rating: 5.0,
    image: "https://images-eu.ssl-images-amazon.com/images/I/61JgLrEsn7L._AC_UL495_SR435,495_.jpg",
    category: "Sweets",
    isBest: true,
  },
  {
    id: 3,
    name: "Mishti Doi",
    description: "Creamy, caramelized fermented sweet yogurt in earthen pots.",
    price: "₹120",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/614cFd9uJAL.jpg",
    category: "Sweets",
    isBest: true,
  },
  {
    id: 4,
    name: "Special Samosa",
    description: "Crispy outer crust with a spiced potato and pea filling.",
    price: "₹45",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1601050633722-3f8d44618e8c?auto=format&fit=crop&w=600&q=80",
    category: "Snacks",
    isBest: false,
  },
  {
    id: 5,
    name: "Kaju Katli",
    description: "Premium cashew fudge thin slices with silver leaf garnish.",
    price: "₹950",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1605197509751-62a29fc05ee2?auto=format&fit=crop&w=600&q=80",
    category: "Sweets",
    isBest: false,
  },
  {
    id: 6,
    name: "Ghee Laddu",
    description: "Traditional gram flour balls roasted in pure desi ghee.",
    price: "₹550",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1630131735161-000c25b33190?auto=format&fit=crop&w=600&q=80",
    category: "Sweets",
    isBest: true,
  },
  {
    id: 7,
    name: "Premium Gift Box",
    description: "An assortment of our finest dry sweets for special occasions.",
    price: "₹1250",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1549462980-6a03472c3ee1?auto=format&fit=crop&w=600&q=80",
    category: "Gifting",
    isBest: false,
  },
  {
    id: 8,
    name: "Butter Cookies",
    description: "Hand-crafted melt-in-the-mouth cookies with rich butter.",
    price: "₹280",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
    category: "Bakery",
    isBest: false,
  }
];

export const TESTIMONIALS = [
  {
    name: "Ananya Ghosh",
    role: "Kolkata Food Blogger",
    text: "The Baked Sandesh here is the stuff of legends. Kamdhenu has maintained the same authentic taste for decades.",
    rating: 5,
  },
  {
    name: "Subhashis Das",
    role: "Regular Customer",
    text: "For every festival, Kamdhenu is our first choice. Their hygiene and quality are unmatched in the city.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Home Maker",
    text: "The Mishti Doi is exactly like how my grandma used to make it. Pure and delicious.",
    rating: 5,
  },
];

export const FAQS = [
  {
    question: "Do you ship outside Kolkata?",
    answer: "We currently deliver within Kolkata and its surrounding areas. For outside shipping, please contact our bulk order desk.",
  },
  {
    question: "Are your sweets made with pure ghee?",
    answer: "Yes, all our traditional ghee-based sweets use only 100% pure premium desi ghee.",
  },
  {
    question: "Do you offer sugar-free options?",
    answer: "Yes, we have a growing range of sugar-free Sandesh and Stevia-based sweets for health-conscious customers.",
  },
];

export const BLOG_POSTS = [
  {
    title: "History of Bengali Sweets",
    date: "Jan 10, 2026",
    excerpt: "How the Portuguese and Dutch influence shaped our modern Mishti.",
    image: "https://images.unsplash.com/photo-1589119634735-121045ef3bc8?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Making of the Perfect Rosogolla",
    date: "Feb 05, 2026",
    excerpt: "The science of temperature and chhena quality in making it spongy.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
  },
];

export const SOCIAL_GRID = [
  "https://images.unsplash.com/photo-1589119634735-121045ef3bc8?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1571101628768-6bae026844b6?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1601050633722-3f8d44618e8c?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1605197509751-62a29fc05ee2?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1630131735161-000c25b33190?auto=format&fit=crop&w=300&q=80"
];

export const FEATURE_CARDS = [
  {
    title: "Best Sweets",
    description: "Authentic Bengali delights crafted with pure Desi Ghee and Chhena.",
    color: "bg-food-brown",
    icon: "Burger", // Keeping icon ID as Burger for logic mapping in App.tsx
  },
  {
    title: "Top Quality",
    description: "No preservatives, only fresh ingredients from local farms.",
    color: "bg-food-mauve",
    icon: "Award",
  },
  {
    title: "Signature Taste",
    description: "Award-winning recipes perfected over 30 years of heritage.",
    color: "bg-food-tan",
    icon: "Utensils",
  },
  {
    title: "Daily Specials",
    description: "Freshly made snacks and sweets available every morning.",
    color: "bg-food-yellow",
    icon: "Pizza", // Keeping icon ID as Pizza for logic mapping
    textColor: "text-food-dark",
  },
];
