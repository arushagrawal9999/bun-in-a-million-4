const BUN_DATA = {
  business: {
    name: "Bun in a Million",
    tagline: "Big flavors, chill vibes, zero rush.",
    address: "303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001",
    hours: "Daily: 11:30 AM – 11:00 PM",
    instagram: "https://www.instagram.com/bun.in.a.million/?hl=en",
    handle: "@bun.in.a.million",
    mapsUrl: "https://maps.app.goo.gl/CeYvcRKA2i21X98h9",
    phone: "+91 761 404 2810"
  },

  menuItems: [
    {
      id: "spicy-paneer-burger",
      name: "Spicy Paneer Crunch Burger",
      category: "burgers",
      price: 169,
      diet: "veg",
      badge: "Bestseller",
      desc: "Crisp herb-crusted cottage cheese patty, aged cheddar slice, shredded iceberg, pickled jalapenos, and house smoky chipotle mayo on a toasted sesame brioche bun.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "classic-fried-chicken-burger",
      name: "Classic Fried Chicken Burger",
      category: "burgers",
      price: 179,
      diet: "nonveg",
      badge: "Signature",
      desc: "Buttermilk-brined crispy chicken thigh, melted cheese, crunchy slaw, dill pickles, and garlic aioli inside a butter-toasted brioche bun.",
      image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "mexican-bean-burger",
      name: "Veg Mexican Bean Patty Burger",
      category: "burgers",
      price: 160,
      diet: "veg",
      badge: "Crowd Favorite",
      desc: "Spiced black bean and sweet corn patty topped with melted cheese, fresh tomato salsa, crispy tortilla crunch, and tangy Southwest sauce.",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "bbq-chicken-burger",
      name: "Smoky BBQ Chicken Burger",
      category: "burgers",
      price: 189,
      diet: "nonveg",
      badge: "Chef's Pick",
      desc: "Flame-seared chicken patty glazed in rich hickory barbecue sauce, caramelized onions, cheddar melt, and crisp lettuce.",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "crispy-chicken-wrap",
      name: "Crispy Chicken Fajita Wrap",
      category: "wraps",
      price: 165,
      diet: "nonveg",
      badge: "Hot Seller",
      desc: "Golden spiced chicken tenders rolled in a warm tortilla with bell peppers, crisp lettuce, melted cheese, and creamy peri-peri dressing.",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "spicy-paneer-wrap",
      name: "Tandoori Paneer Tikka Wrap",
      category: "wraps",
      price: 165,
      diet: "veg",
      badge: "Veg Favorite",
      desc: "Char-grilled tandoori paneer strips, crunchy onions, mint-yogurt drizzle, and cheddar folded inside a griddled tortilla wrap.",
      image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "cheesy-mushroom-wrap",
      name: "Cheesy Garlic Mushroom Wrap",
      category: "wraps",
      price: 180,
      diet: "veg",
      badge: "Comfort Pick",
      desc: "Butter-garlic sautéed button mushrooms, sweet corn, mozzarella pull, and herbed mayo wrapped and toasted to golden perfection.",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "double-cheese-fries",
      name: "Double Cheese Loaded Fries",
      category: "appetizers",
      price: 160,
      diet: "veg",
      badge: "Shareable",
      desc: "Crisp skin-on golden fries drenched in warm aged cheddar sauce, peri-peri dust, jalapenos, and roasted garlic drizzle.",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "lemon-garlic-wings",
      name: "Lemon Garlic Chicken Wings",
      category: "appetizers",
      price: 179,
      diet: "nonveg",
      badge: "Crispy",
      desc: "Six juicy wings tossed in zesty roasted garlic butter, cracked black pepper, and fresh herbs, served with cool ranch dip.",
      image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "mozzarella-sticks",
      name: "Golden Mozzarella Cheese Sticks",
      category: "appetizers",
      price: 150,
      diet: "veg",
      badge: "Cheese Pull",
      desc: "Herb-breaded mozzarella sticks fried crisp on the outside with a molten center, paired with tangy marinara dip.",
      image: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "belgian-chocolate-shake",
      name: "Dark Belgian Chocolate Shake",
      category: "shakes",
      price: 155,
      diet: "veg",
      badge: "Thick Shake",
      desc: "Velvety dark chocolate gelato spun thick with chilled milk, cocoa fudge swirl, and shaved chocolate curls.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "strawberry-cheesecake-shake",
      name: "Strawberry Cheesecake Shake",
      category: "shakes",
      price: 165,
      diet: "veg",
      badge: "House Special",
      desc: "Creamy vanilla bean and strawberry compote blended with biscuit crumble for a rich dessert-in-a-glass experience.",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=85"
    },
    {
      id: "caramel-cold-coffee",
      name: "Roasted Hazelnut Cold Frappe",
      category: "shakes",
      price: 149,
      diet: "veg",
      badge: "Chill Pick",
      desc: "Double-shot espresso blended with roasted hazelnut syrup, vanilla ice cream, and a light mocha dust.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"
    }
  ],

  galleryItems: [
    {
      src: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85",
      title: "Double Stacked Brioche Burgers",
      caption: "Freshly toasted sesame buns straight off the Civil Lines grill.",
      layout: "wide"
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
      title: "Evening Hangout Table",
      caption: "Warm lighting and relaxed seating made for post-college catchups.",
      layout: "tall"
    },
    {
      src: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85",
      title: "Griddled Tortilla Wraps",
      caption: "Loaded wraps packed with crisp fillings and house sauces.",
      layout: "third"
    },
    {
      src: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85",
      title: "Thick Craft Shakes",
      caption: "Spun to order for Jabalpur afternoons and late-evening cravings.",
      layout: "third"
    },
    {
      src: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
      title: "Loaded Cheese & Peri-Peri Fries",
      caption: "The non-negotiable table centerpiece for every group hangout.",
      layout: "third"
    }
  ]
};
