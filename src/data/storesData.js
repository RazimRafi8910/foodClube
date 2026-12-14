export const DELIVERY_PARTNERS = [
  {
    name: 'Blinkit',
    deliveryTime: '10 Mins',
    icon: '⚡',
    color: 'from-amber-400 to-yellow-500',
    availableCities: 'Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Kochi, Ahmedabad',
    link: 'https://blinkit.com'
  },
  {
    name: 'Swiggy Instamart',
    deliveryTime: '12 Mins',
    icon: '🛵',
    color: 'from-orange-500 to-amber-600',
    availableCities: 'All Tier 1 & Tier 2 Metro Cities',
    link: 'https://www.swiggy.com/instamart'
  },
  {
    name: 'Zepto',
    deliveryTime: '10 Mins',
    icon: '🚀',
    color: 'from-purple-600 to-indigo-600',
    availableCities: 'Mumbai, Bangalore, Delhi NCR, Hyderabad, Chennai, Pune',
    link: 'https://www.zeptonow.com'
  },
  {
    name: 'Amazon Fresh',
    deliveryTime: 'Same Day / Slot',
    icon: '📦',
    color: 'from-emerald-600 to-teal-700',
    availableCities: 'Over 60 Cities Pan-India',
    link: 'https://www.amazon.in/fresh'
  },
  {
    name: 'BigBasket (BB Now)',
    deliveryTime: '15-30 Mins',
    icon: '🛒',
    color: 'from-red-500 to-rose-600',
    availableCities: 'Major Metro & Tier 2 Cities',
    link: 'https://www.bigbasket.com'
  }
];

export const RETAIL_SUPERMARKETS = [
  {
    name: 'Lulu Hypermarket',
    locations: 'Kochi, Bangalore, Trivandrum, Hyderabad, Coimbatore, Lucknow',
    badge: 'Exclusive End-Cap Frozen Freezer Partner',
    addressSnippet: 'Available in dedicated FoodClube Sub-Zero Freezers'
  },
  {
    name: 'Nature’s Basket',
    locations: 'Mumbai, Bangalore, Pune, Kolkata',
    badge: 'Artisanal Gourmet Section',
    addressSnippet: 'Premium Frozen Appetizers Counter'
  },
  {
    name: 'Reliance Smart Bazaar',
    locations: 'Pan India (450+ Supermarkets)',
    badge: 'Nationwide Retail Network',
    addressSnippet: 'Frozen Snacks & Breakfast Essentials Aisle'
  },
  {
    name: 'Star Bazaar / Foodhall',
    locations: 'Mumbai, Pune, Bangalore',
    badge: 'Gourmet Cold Chain Partner',
    addressSnippet: 'International & Regional Ready-to-Cook Bay'
  },
  {
    name: 'Spencer’s Retail',
    locations: 'Kolkata, Lucknow, Hyderabad, Chennai',
    badge: 'Heritage Retail Stockist',
    addressSnippet: 'Party Snacks & Quick Fry Freezer 4'
  }
];

export const SAMPLE_PINCODES = {
  '560001': { city: 'Bengaluru (MG Road/Central)', delivery: 'Available in 10 mins via Blinkit, Zepto & Instamart', stores: ['Lulu Mall Rajajinagar', 'Nature\'s Basket Indiranagar', 'Reliance Smart'] },
  '400001': { city: 'Mumbai (Fort / South Mumbai)', delivery: 'Available in 10 mins via Zepto & Blinkit', stores: ['Nature\'s Basket Churchgate', 'Star Bazaar Bandra', 'Sahakari Bhandar'] },
  '110001': { city: 'New Delhi (Connaught Place)', delivery: 'Available in 10 mins via Blinkit & Instamart', stores: ['Modern Bazaar Connaught Place', 'Spencer\'s Hypermarket'] },
  '682001': { city: 'Kochi (Ernakulam Central)', delivery: 'Available in 15 mins via Instamart & BigBasket', stores: ['Lulu Hypermarket Edapally', 'Margin Free Supermarket'] },
  '500001': { city: 'Hyderabad (Abids/Banjara Hills)', delivery: 'Available in 10 mins via Zepto & Blinkit', stores: ['Lulu Mall Kukatpally', 'Ratnadeep Supermarket'] },
  '600001': { city: 'Chennai (George Town/T. Nagar)', delivery: 'Available in 12 mins via Instamart & Zepto', stores: ['Lulu Hypermarket Chennai', 'Spencer\'s Express'] }
};
