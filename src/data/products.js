const image = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const products = [
  { id: 'lavender-soap', name: 'Lavender Soap', weight: '100g', description: 'A beautiful lavender-inspired handmade glycerin soap.', price: 150, category: 'women', image: image('photo-1608571423902-eed4a5ad8108') },
  { id: 'pink-rose-lip-balm', name: 'Pink Rose Lip Balm', weight: '5g', description: 'A rose-inspired lip care essential for everyday use.', price: 75, category: 'women', image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'rose-face-mask-demo', name: 'Rose Face Mask', description: 'A floral-inspired addition to your at-home routine.', price: 349, category: 'women', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'aloe-vera-gel-demo', name: 'Aloe Vera Gel', description: 'A fresh-feeling botanical self-care staple.', price: 229, category: 'women', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'floral-face-wash-demo', name: 'Floral Face Wash', description: 'A gentle-looking daily cleansing ritual.', price: 299, category: 'women', demo: true, image: image('photo-1556229010-6c3f2c9ca5f8') },
  { id: 'gentle-moisturizer-demo', name: 'Gentle Moisturizer', description: 'A soft, simple step for your everyday routine.', price: 429, category: 'women', demo: true, image: image('photo-1600185365483-26d7a4cc7519') },
  { id: 'herbal-body-scrub-demo', name: 'Herbal Body Scrub', description: 'A botanical-inspired moment of self-care.', price: 389, category: 'women', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'botanical-body-lotion-demo', name: 'Botanical Body Lotion', description: 'A light, floral touch for your daily ritual.', price: 399, category: 'women', demo: true, image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'mens-face-wash-demo', name: "Men's Face Wash", description: 'An easy, nature-inspired start to the day.', price: 299, category: 'men', demo: true, image: image('photo-1556229010-6c3f2c9ca5f8') },
  { id: 'mens-aloe-gel-demo', name: 'Aloe Vera Gel', description: 'A fresh-feeling botanical self-care staple.', price: 229, category: 'men', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'refreshing-soap-demo', name: 'Refreshing Soap', description: 'A simple, plant-inspired part of your routine.', price: 149, category: 'men', demo: true, image: image('photo-1608571423902-eed4a5ad8108') },
  { id: 'daily-moisturizer-demo', name: 'Daily Moisturizer', description: 'A considered everyday skincare essential.', price: 399, category: 'men', demo: true, image: image('photo-1600185365483-26d7a4cc7519') },
  { id: 'mens-lip-balm-demo', name: 'Lip Balm', description: 'A pocket-sized addition to your daily ritual.', price: 99, category: 'men', demo: true, image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'face-scrub-demo', name: 'Face Scrub', description: 'A botanical-inspired moment of self-care.', price: 279, category: 'men', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'body-lotion-demo', name: 'Body Lotion', description: 'A light, simple step for after your shower.', price: 349, category: 'men', demo: true, image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'herbal-cleanser-demo', name: 'Herbal Cleanser', description: 'An easy, nature-inspired start to the day.', price: 319, category: 'men', demo: true, image: image('photo-1556229010-6c3f2c9ca5f8') },
  { id: 'gentle-baby-soap-demo', name: 'Gentle Baby Soap', description: 'A softly styled sample product for little routines.', price: 129, category: 'kids', demo: true, image: image('photo-1608571423902-eed4a5ad8108') },
  { id: 'kids-lip-balm-demo', name: 'Kids Lip Balm', description: 'A sample lip-care pick for little self-care moments.', price: 89, category: 'kids', demo: true, image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'baby-lotion-demo', name: 'Baby Lotion', description: 'A simple sample product for the collection.', price: 249, category: 'kids', demo: true, image: image('photo-1600185365483-26d7a4cc7519') },
  { id: 'kids-aloe-gel-demo', name: 'Aloe Vera Gel', description: 'A botanical-inspired sample self-care pick.', price: 199, category: 'kids', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'kids-body-wash-demo', name: 'Kids Body Wash', description: 'A softly styled sample product for little routines.', price: 229, category: 'kids', demo: true, image: image('photo-1556229010-6c3f2c9ca5f8') },
  { id: 'kids-moisturizer-demo', name: 'Gentle Moisturizer', description: 'A simple sample product for the collection.', price: 279, category: 'kids', demo: true, image: image('photo-1600185365483-26d7a4cc7519') },
  { id: 'baby-care-cream-demo', name: 'Baby Care Cream', description: 'A softly styled sample product for little routines.', price: 259, category: 'kids', demo: true, image: image('photo-1601049541289-9b1b7bbbfe19') },
  { id: 'soft-skin-essentials-demo', name: 'Soft Skin Essentials', description: 'A sample collection pick for a little self-care.', price: 329, category: 'kids', demo: true, image: image('photo-1608248543803-ba4f8c70ae0b') },
];

export const featuredProducts = products.filter((product) => ['lavender-soap', 'pink-rose-lip-balm', 'rose-face-mask-demo', 'floral-face-wash-demo'].includes(product.id));
