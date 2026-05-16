import type { ActivityItem, MapPin, Planter, Story } from "./types";

export const liveActivities: ActivityItem[] = [
  {
    id: "1",
    icon: "🌱",
    message: "Aryan planted a Neem tree in Jaipur",
    time: "2m ago",
  },
  {
    id: "2",
    icon: "📍",
    message: "Growth update added from Nagaur",
    time: "5m ago",
  },
  {
    id: "3",
    icon: "📸",
    message: "New forest story uploaded from Udaipur",
    time: "8m ago",
  },
  {
    id: "4",
    icon: "🌳",
    message: "Priya verified 12 trees in a village drive",
    time: "12m ago",
  },
  {
    id: "5",
    icon: "❤️",
    message: "Community loved Meera's school plantation story",
    time: "15m ago",
  },
];

export const stories: Story[] = [
  {
    id: "1",
    username: "Atharva",
    avatar: "A",
    treeType: "Neem",
    preview:
      "I planted this Neem tree near my village school. Students water it every morning now.",
    location: "Nagaur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
    likes: 234,
    comments: 18,
  },
  {
    id: "2",
    username: "Meera",
    avatar: "M",
    treeType: "Banyan",
    preview:
      "Our community drive turned an empty plot into shade for the whole neighborhood.",
    location: "Jaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&q=80",
    likes: 512,
    comments: 42,
  },
  {
    id: "3",
    username: "Rohan",
    avatar: "R",
    treeType: "Peepal",
    preview:
      "Month 3 update — new leaves everywhere. The sapling survived the hottest summer.",
    location: "Udaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
    likes: 189,
    comments: 11,
  },
  {
    id: "4",
    username: "Kavya",
    avatar: "K",
    treeType: "Amaltas",
    preview:
      "Before and after from our lane plantation — dusty road to green corridor in six months.",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1426604966848-d7ad8d697b5f?w=600&q=80",
    likes: 367,
    comments: 29,
  },
];

export const mapPins: MapPin[] = [
  {
    id: "1",
    lat: 26.9,
    lng: 75.8,
    treeType: "Neem",
    planter: "Atharva",
    plantedAgo: "2 months ago",
    status: "Healthy Growth",
  },
  {
    id: "2",
    lat: 27.0,
    lng: 73.7,
    treeType: "Banyan",
    planter: "Meera",
    plantedAgo: "4 months ago",
    status: "Thriving",
  },
  {
    id: "3",
    lat: 24.6,
    lng: 73.7,
    treeType: "Peepal",
    planter: "Rohan",
    plantedAgo: "3 months ago",
    status: "New leaves",
  },
  {
    id: "4",
    lat: 26.2,
    lng: 72.9,
    treeType: "Amaltas",
    planter: "Kavya",
    plantedAgo: "6 months ago",
    status: "Mature canopy",
  },
];

export const featuredPlanters: Planter[] = [
  {
    id: "1",
    name: "Atharva",
    avatar: "A",
    treesPlanted: 47,
    stories: 12,
    badge: "🛡 Earth Guardian",
    rank: 1,
  },
  {
    id: "2",
    name: "Meera",
    avatar: "M",
    treesPlanted: 38,
    stories: 19,
    badge: "🌳 Forest Builder",
    rank: 2,
  },
  {
    id: "3",
    name: "Rohan",
    avatar: "R",
    treesPlanted: 31,
    stories: 8,
    badge: "🔥 30 Day Contributor",
    rank: 3,
  },
];

export const impactStats = [
  { label: "Trees Planted", value: "12,847", suffix: "+" },
  { label: "Stories Shared", value: "3,291", suffix: "" },
  { label: "Active Planters", value: "1,204", suffix: "" },
  { label: "Villages Reached", value: "186", suffix: "" },
];

export const growthStages = [
  {
    label: "Day 1",
    period: "Sapling",
    description: "First roots in soil. Hope planted.",
  },
  {
    label: "Month 1",
    period: "Early growth",
    description: "Stem strengthens. Community checks in.",
  },
  {
    label: "Month 3",
    period: "New leaves",
    description: "Canopy begins. Photos shared to feed.",
  },
  {
    label: "Month 6",
    period: "Healthy tree",
    description: "Shade returns. Impact visible on map.",
  },
];

export const badges = [
  { icon: "🌱", name: "First Plantation", desc: "Plant your first tree" },
  { icon: "🌳", name: "Forest Builder", desc: "10+ trees verified" },
  { icon: "🛡", name: "Earth Guardian", desc: "Lead a community drive" },
  { icon: "🔥", name: "30 Day Contributor", desc: "30-day activity streak" },
];
