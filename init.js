const mongoose = require('mongoose');

const listing=require("./models/listing.js")
main()

.then(()=>{
    console.log("connection ok")
})
.catch((err)=>{
    console.log(err)
})

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
}

const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway.",
    image: { url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b", filename: "file1" },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "trending"
  },
  {
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city in this stylish loft apartment.",
    image: { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", filename: "file2" },
    price: 1200,
    location: "New York City",
    country: "United States",
    category: "iconic-cities"
  },
  {
    title: "Mountain Retreat",
    description: "Peaceful mountain cabin surrounded by nature.",
    image: { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d", filename: "file3" },
    price: 1000,
    location: "Aspen",
    country: "United States",
    category: "mountains"
  },
  {
    title: "Historic Villa in Tuscany",
    description: "Beautiful villa with vineyards and hills.",
    image: { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945", filename: "file4" },
    price: 2500,
    location: "Florence",
    country: "Italy",
    category: "farms"
  },
  {
    title: "Secluded Treehouse Getaway",
    description: "Unique treehouse in nature.",
    image: { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4", filename: "file5" },
    price: 800,
    location: "Portland",
    country: "United States",
    category: "camping"
  },
  {
    title: "Beachfront Paradise",
    description: "Condo with direct beach access.",
    image: { url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9", filename: "file6" },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
    category: "amazing-pools"
  },
  {
    title: "Rustic Cabin by the Lake",
    description: "Perfect for fishing and kayaking.",
    image: { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", filename: "file7" },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
    category: "camping"
  },
  {
    title: "Luxury Penthouse with City Views",
    description: "Luxury living with skyline views.",
    image: { url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd", filename: "file8" },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
    category: "rooms"
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description: "Swiss Alps ski experience.",
    image: { url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb", filename: "file9" },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
    category: "mountains"
  },
  {
    title: "Safari Lodge in the Serengeti",
    description: "Wildlife experience in Africa.",
    image: { url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e", filename: "file10" },
    price: 4000,
    location: "Serengeti",
    country: "Tanzania",
    category: "trending"
  },
  {
    title: "Historic Canal House",
    description: "Stay in Amsterdam canal house.",
    image: { url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4", filename: "file11" },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
    category: "iconic-cities"
  },
  {
    title: "Private Island Retreat",
    description: "Exclusive island stay.",
    image: { url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972", filename: "file12" },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
    category: "trending"
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description: "Classic countryside cottage.",
    image: { url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f", filename: "file13" },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
    category: "farms"
  },
  {
    title: "Historic Brownstone in Boston",
    description: "Elegant historic home.",
    image: { url: "https://images.unsplash.com/photo-1533619239233-6280475a633a", filename: "file14" },
    price: 2200,
    location: "Boston",
    country: "United States",
    category: "iconic-cities"
  },
  {
    title: "Beachfront Bungalow in Bali",
    description: "Tropical beach stay.",
    image: { url: "https://images.unsplash.com/photo-1602391833977-358a52198938", filename: "file15" },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
    category: "amazing-pools"
  },
  {
    title: "Mountain View Cabin in Banff",
    description: "Cabin with mountain views.",
    image: { url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb", filename: "file16" },
    price: 1500,
    location: "Banff",
    country: "Canada",
    category: "mountains"
  },
  {
    title: "Art Deco Apartment in Miami",
    description: "Stylish apartment.",
    image: { url: "https://images.unsplash.com/photo-1670963964797-942df1804579", filename: "file17" },
    price: 1600,
    location: "Miami",
    country: "United States",
    category: "rooms"
  },
  {
    title: "Tropical Villa in Phuket",
    description: "Luxury villa with pool.",
    image: { url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9", filename: "file18" },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
    category: "amazing-pools"
  },
  {
    title: "Historic Castle in Scotland",
    description: "Royal castle stay.",
    image: { url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98", filename: "file19" },
    price: 4000,
    location: "Scotland",
    country: "United Kingdom",
    category: "castles"
  },
  {
    title: "Desert Oasis in Dubai",
    description: "Luxury desert experience.",
    image: { url: "https://images.unsplash.com/photo-1518684079-3c830dcef090", filename: "file20" },
    price: 5000,
    location: "Dubai",
    country: "UAE",
    category: "trending"
  },
  {
    title: "Rustic Log Cabin in Montana",
    description: "Cozy forest cabin.",
    image: { url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f", filename: "file21" },
    price: 1100,
    location: "Montana",
    country: "United States",
    category: "camping"
  },
  {
    title: "Beachfront Villa in Greece",
    description: "Mediterranean villa.",
    image: { url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f", filename: "file22" },
    price: 2500,
    location: "Mykonos",
    country: "Greece",
    category: "amazing-pools"
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description: "Nature escape.",
    image: { url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7", filename: "file23" },
    price: 750,
    location: "Costa Rica",
    country: "Costa Rica",
    category: "rooms"
  },
  {
    title: "Historic Cottage in Charleston",
    description: "Classic southern charm.",
    image: { url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904", filename: "file24" },
    price: 1600,
    location: "Charleston",
    country: "United States",
    category: "iconic-cities"
  },
  {
    title: "Modern Apartment in Tokyo",
    description: "City living in Tokyo.",
    image: { url: "https://images.unsplash.com/photo-1480796927426-f609979314bd", filename: "file25" },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
    category: "iconic-cities"
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description: "Relax by the lake.",
    image: { url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce", filename: "file26" },
    price: 1200,
    location: "New Hampshire",
    country: "United States",
    category: "camping"
  }
];

// const initDb=async()=>{
//   await listing.deleteMany({})
//   newsamepleListings=sampleListings.map((el)=>{
//     return {...el,owner:"69de1de17eeb5dd74ff4dcb3"}
//   })
//   result=await listing.insertMany(newsamepleListings)
//   console.log(result)
//   console.log(newsamepleListings)

// }

// initDb()


// listing.insertMany(sampleListings)
// .then((result)=>{
//     console.log(result)
// })
// .catch((err)=>{
//     console.log(err)
// })
