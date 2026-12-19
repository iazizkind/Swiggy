const restaurants = [
  {
    id: 1,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/vtq7lsa19wu1w7qsx11b",
    name: "Tashi Tibet Restaurant",
    rating: 4.3,
    time: "20-30 mins",
    deliveryTime: 30,
    cuisines: "Tibetan, Chinese",
    area: "Half Nagarjan",
    menu: [
      {
        category: "Recommended",
        items: [
          { id: 101, name: "Chicken Momos", price: 180, isVeg: false },
          { id: 102, name: "Veg Thukpa", price: 150, isVeg: true },
        ],
      },
      {
        category: "Noodles",
        items: [
          { id: 103, name: "Chicken Chowmein", price: 160, isVeg: false },
          { id: 104, name: "Veg Hakka Noodles", price: 140, isVeg: true },
        ],
      },
    ],
  },
  {
    id: 2,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/c0nmquycfzi5qgquhsqe",
    name: "Sher E Punjab",
    rating: 4.3,
    time: "20-30 mins",
    deliveryTime: 30,
    cuisines: "Punjabi, Indian",
    area: "Golaghat Road",
    menu: [
      {
        category: "Recommended",
        items: [
          { id: 201, name: "Butter Chicken", price: 320, isVeg: false },
          { id: 202, name: "Paneer Tikka", price: 260, isVeg: true },
        ],
      },
      {
        category: "Breads",
        items: [
          { id: 203, name: "Butter Naan", price: 50, isVeg: true },
          { id: 204, name: "Garlic Naan", price: 60, isVeg: true },
        ],
      },
    ],
  },
  {
    id: 3,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/5/b42d77a6-8e03-4582-a983-1cc4491739cc_807784.JPG",
    name: "Burger Point",
    rating: 4.1,
    time: "25-30 mins",
    deliveryTime: 30,
    cuisines: "Burgers, American",
    area: "Main Market",
    menu: [
      {
        category: "Recommended",
        items: [
          { id: 301, name: "Classic Veg Burger", price: 120, isVeg: true },
          { id: 302, name: "Crispy Chicken Burger", price: 160, isVeg: false },
        ],
      },
      {
        category: "Sides",
        items: [
          { id: 303, name: "French Fries", price: 90, isVeg: true },
          { id: 304, name: "Chicken Nuggets", price: 130, isVeg: false },
        ],
      },
    ],
  },
  {
    id: 4,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/17/5469f85c-a864-4b9b-a329-cacd4d8593c7_279903.JPG",
    name: "Biryani House",
    rating: 4.5,
    time: "30-35 mins",
    deliveryTime: 35,
    cuisines: "Biryani, Mughlai",
    area: "Station Road",
    menu: [
      {
        category: "Recommended",
        items: [
          { id: 401, name: "Chicken Biryani", price: 280, isVeg: false },
          { id: 402, name: "Veg Biryani", price: 220, isVeg: true },
        ],
      },
      {
        category: "Starters",
        items: [
          { id: 403, name: "Chicken 65", price: 240, isVeg: false },
          { id: 404, name: "Paneer 65", price: 210, isVeg: true },
        ],
      },
    ],
  },
];

export default restaurants;