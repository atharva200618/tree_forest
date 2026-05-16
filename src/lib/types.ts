export interface Story {
  id: string;
  username: string;
  avatar: string;
  treeType: string;
  preview: string;
  location: string;
  image: string;
  likes: number;
  comments: number;
}

export interface ActivityItem {
  id: string;
  icon: string;
  message: string;
  time: string;
}

export interface MapPin {
  id: string;
  lat: number;
  lng: number;
  treeType: string;
  planter: string;
  plantedAgo: string;
  status: string;
}

export interface Planter {
  id: string;
  name: string;
  avatar: string;
  treesPlanted: number;
  stories: number;
  badge: string;
  rank: number;
}

export interface GrowthStage {
  label: string;
  period: string;
  description: string;
}
