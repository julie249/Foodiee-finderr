const mongoose = require("mongoose");
const Restaurant = require("./models/Restaurant");

mongoose.connect("mongodb://127.0.0.1:27017/foodieFinder");

const restaurants = [
  {
    name: "Spicy Villa",
    cuisine: "Indian",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  },
  {
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65"
  },
  {
    name: "Sushi World",
    cuisine: "Japanese",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754"
  },
  {
    name: "Burger Town",
    cuisine: "American",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
  },
  {
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246"
  },
  {
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1601924638867-3ec2f3c1f7f0"
  },
  {
    name: "Mediterranean Delight",
    cuisine: "Mediterranean",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  },
  {
    name: "Paris Cafe",
    cuisine: "French",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  }
];

const seedDB = async () => {
  await Restaurant.deleteMany({});
  await Restaurant.insertMany(restaurants);
  console.log("Restaurant data inserted!");
  mongoose.connection.close();
};

seedDB();