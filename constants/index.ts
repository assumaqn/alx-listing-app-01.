import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Cozy Apartment",
    rating: 4.5,
    address: { city: "New York", country: "USA" },
    image: "/images/cozy-apartment.jpg",
    description: "A cozy apartment in the heart of the city.",
    category: ["WiFi", "Kitchen", "Heating"],
    price: 120,
    reviews: [
      {
        name: "Alice",
        avatar: "/avatars/alice.jpg",
        rating: 5,
        comment: "Great stay, very comfortable!",
      },
      {
        name: "Bob",
        avatar: "/avatars/bob.jpg",
        rating: 4,
        comment: "Good location, clean apartment.",
      },
    ],
  },
  // add more properties here
];
