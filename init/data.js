const sampleListings = [
  {
    title: "Luxury 3BHK Villa with Private Pool",
    description: "A modern villa featuring a private swimming pool, lush garden, and spacious living area. Perfect for family getaways.",
    image: { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", filename: "listing1" },
    price: 7500,
    location: "Bhiwani, Haryana",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [76.1391, 28.7930] }
  },
  {
    title: "Cozy 2BHK Apartment in City Center",
    description: "A furnished apartment close to shopping malls, metro, and restaurants. Ideal for business or leisure trips.",
    image: { url: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg", filename: "listing2" },
    price: 2800,
    location: "Delhi",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [77.2090, 28.6139] }
  },
  {
    title: "Beachfront Cottage with Ocean View",
    description: "Wake up to the sound of waves in this peaceful beachfront cottage. Great for a romantic getaway.",
    image: { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511", filename: "listing3" },
    price: 6500,
    location: "Goa",
    country: "India",
    category: "Beach",
    geometry: { type: "Point", coordinates: [73.8567, 15.2993] }
  },
  {
    title: "Modern Studio Apartment",
    description: "Compact, affordable, and stylish studio apartment. Perfect for students and solo travelers.",
    image: { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688", filename: "listing4" },
    price: 1800,
    location: "Bangalore",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [77.5946, 12.9716] }
  },
  {
    title: "Traditional Farmhouse Stay",
    description: "Experience rural charm with modern comforts in this spacious farmhouse surrounded by greenery.",
    image: { url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6", filename: "listing5" },
    price: 5500,
    location: "Punjab",
    country: "India",
    category: "Farms",
    geometry: { type: "Point", coordinates: [75.3412, 31.1471] }
  },
  {
    title: "Luxury Penthouse with City View",
    description: "Enjoy stunning city skyline views from this high-rise penthouse. Includes balcony, kitchen, and lounge.",
    image: { url: "https://images.unsplash.com/photo-1501183638710-841dd1904471", filename: "listing6" },
    price: 8200,
    location: "Mumbai",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [72.8777, 19.0760] }
  },
  {
    title: "Himalayan Wooden Cottage",
    description: "A cozy wooden cabin in the Himalayas. Perfect for peace seekers and trekking enthusiasts.",
    image: { url: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b2", filename: "listing7" },
    price: 4000,
    location: "Manali, Himachal Pradesh",
    country: "India",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [77.1887, 32.2396] }
  },
  {
    title: "Lakeview Glass Villa",
    description: "A unique glass villa overlooking a serene lake. Modern interiors and open design.",
    image: { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267", filename: "listing8" },
    price: 9500,
    location: "Udaipur, Rajasthan",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [73.7125, 24.5854] }
  },
  {
    title: "Heritage Haveli Stay",
    description: "Live like royalty in this heritage haveli with authentic Rajasthani architecture and decor.",
    image: { url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b", filename: "listing9" },
    price: 7000,
    location: "Jaipur, Rajasthan",
    country: "India",
    category: "Heritage",
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] }
  },
  {
    title: "Forest Treehouse Retreat",
    description: "Stay in a treehouse surrounded by nature, perfect for adventure and eco-friendly experiences.",
    image: { url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7", filename: "listing10" },
    price: 5000,
    location: "Kerala",
    country: "India",
    category: "Forest",
    geometry: { type: "Point", coordinates: [76.2711, 10.8505] }
  },
  {
    title: "Mountain View Chalet",
    description: "A beautiful chalet with panoramic views of the mountains, offering fireplace and outdoor deck.",
    image: { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511", filename: "listing11" },
    price: 7200,
    location: "Darjeeling, West Bengal",
    country: "India",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [88.2627, 27.0410] }
  },
  {
    title: "Desert Camp Stay",
    description: "Luxury tents with modern comfort in the middle of the Thar desert. Includes cultural programs.",
    image: { url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb", filename: "listing12" },
    price: 4500,
    location: "Jaisalmer, Rajasthan",
    country: "India",
    category: "Adventure",
    geometry: { type: "Point", coordinates: [70.9167, 26.9157] }
  },
  {
    title: "Luxury Houseboat Stay",
    description: "Experience Kerala backwaters in a fully furnished luxury houseboat with meals included.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", filename: "listing13" },
    price: 8500,
    location: "Alleppey, Kerala",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] }
  },
  {
    title: "Cliffside Villa with Infinity Pool",
    description: "An exotic villa built on a cliffside with an infinity pool facing the ocean.",
    image: { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750", filename: "listing14" },
    price: 12000,
    location: "Varkala, Kerala",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [76.7160, 8.7382] }
  },
  {
    title: "Budget Hostel Dorm",
    description: "Affordable bunk bed accommodation with shared kitchen and free WiFi. Great for backpackers.",
    image: { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267", filename: "listing15" },
    price: 600,
    location: "Pune",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [73.8567, 18.5204] }
  },
  {
    title: "Modern Riverside Apartment",
    description: "A stylish apartment with balcony overlooking the river. Ideal for couples and solo travelers.",
    image: { url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", filename: "listing16" },
    price: 3200,
    location: "Varanasi, Uttar Pradesh",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [83.0076, 25.3176] }
  },
  {
    title: "Rustic Mountain Cabin",
    description: "A wooden cabin tucked away in the mountains, offering peace, fresh air, and scenic views.",
    image: { url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae", filename: "listing17" },
    price: 3800,
    location: "Kasol, Himachal Pradesh",
    country: "India",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [77.3240, 32.0090] }
  },
  {
    title: "Luxury Poolside Bungalow",
    description: "Spacious bungalow with a private pool, terrace, and garden. Great for group stays.",
    image: { url: "https://images.unsplash.com/photo-1600607688964-a2e8a1f5b0c9", filename: "listing18" },
    price: 9800,
    location: "Lonavala, Maharashtra",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [73.4062, 18.7500] }
  },
  {
    title: "Charming Colonial House",
    description: "Stay in a historic colonial-era house with modern amenities and vintage furniture.",
    image: { url: "https://images.unsplash.com/photo-1502672023488-70e25813eb80", filename: "listing19" },
    price: 5600,
    location: "Pondicherry",
    country: "India",
    category: "Heritage",
    geometry: { type: "Point", coordinates: [79.8083, 11.9416] }
  },
  {
    title: "Boho-Themed Rooftop Loft",
    description: "A vibrant bohemian loft with rooftop garden and colorful interiors.",
    image: { url: "https://images.unsplash.com/photo-1600585154154-8b9dbd7ef98a", filename: "listing20" },
    price: 2700,
    location: "Hyderabad, Telangana",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [78.4867, 17.3850] }
  },
  {
    title: "Minimalist White Apartment",
    description: "Bright and airy apartment with minimal design, full kitchen, and workspace.",
    image: { url: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6", filename: "listing21" },
    price: 3100,
    location: "Chandigarh",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [76.7794, 30.7333] }
  },
  {
    title: "Hillside Luxury Cottage",
    description: "Private cottage on a hillside with panoramic valley views, wooden interiors, and bonfire area.",
    image: { url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353", filename: "listing22" },
    price: 7000,
    location: "Nainital, Uttarakhand",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [79.4636, 29.3919] }
  },
  {
    title: "Traditional Kerala Villa",
    description: "Authentic villa with sloping roof, courtyards, and Kerala-style wooden architecture.",
    image: { url: "https://images.unsplash.com/photo-1599427303058-f04f17d2f6f0", filename: "listing23" },
    price: 6400,
    location: "Kochi, Kerala",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [76.2711, 9.9312] }
  },
  {
    title: "Skyline View Apartment",
    description: "Modern apartment with a balcony overlooking the city skyline. Perfect for professionals.",
    image: { url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267", filename: "listing24" },
    price: 4500,
    location: "Gurgaon, Haryana",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [77.0266, 28.4595] }
  },
  {
    title: "Luxury Cliff Hut",
    description: "Unique wooden hut built on a cliffside offering breathtaking ocean views.",
    image: { url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf", filename: "listing25" },
    price: 8700,
    location: "Andaman & Nicobar Islands",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [92.7383, 11.7401] }
  },
  {
    title: "Boutique Heritage Room",
    description: "Stay in a boutique heritage property with traditional decor and courtyards.",
    image: { url: "https://images.unsplash.com/photo-1554995207-c18c203602cb", filename: "listing26" },
    price: 4200,
    location: "Lucknow, Uttar Pradesh",
    country: "India",
    category: "Heritage",
    geometry: { type: "Point", coordinates: [80.9462, 26.8467] }
  },
  {
    title: "Eco-Friendly Bamboo Cottage",
    description: "Sustainable bamboo cottage with solar power and natural ventilation.",
    image: { url: "https://images.unsplash.com/photo-1628744446160-cdd58f236503", filename: "listing27" },
    price: 3000,
    location: "Meghalaya",
    country: "India",
    category: "Adventure",
    geometry: { type: "Point", coordinates: [91.3662, 25.4670] }
  },
  {
    title: "Luxury Desert Villa",
    description: "Modern villa built in desert style with pool and terrace for stargazing.",
    image: { url: "https://images.unsplash.com/photo-1600607688698-6d5d6e8c1f5c", filename: "listing28" },
    price: 11000,
    location: "Jodhpur, Rajasthan",
    country: "India",
    category: "Luxury",
    geometry: { type: "Point", coordinates: [73.0243, 26.2389] }
  },
  {
    title: "Himalayan Glass Cabin",
    description: "Glass-walled cabin in the Himalayas with 360° mountain views. Cozy fireplace included.",
    image: { url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be", filename: "listing29" },
    price: 9900,
    location: "Leh, Ladakh",
    country: "India",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [77.5667, 34.1526] }
  },
  {
    title: "Countryside Villa with Pool",
    description: "A private villa in the countryside surrounded by farms, featuring a pool and open lawns.",
    image: { url: "https://images.unsplash.com/photo-1501183638710-841dd1904471", filename: "listing30" },
    price: 8900,
    location: "Coorg, Karnataka",
    country: "India",
    category: "Farms",
    geometry: { type: "Point", coordinates: [75.7397, 12.3375] }
  }
];

module.exports = { data: sampleListings };
