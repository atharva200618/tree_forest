export type StoryStatus = "pending" | "approved" | "rejected";
export type UserRole = "user" | "admin" | "moderator";
export type NotificationType =
  | "like"
  | "comment"
  | "badge"
  | "growth_reminder"
  | "community"
  | "story_approved";

export interface Profile {
  id: string;
  username: string;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  role: UserRole;
  xp: number;
  streak: number;
  created_at: string;
}

export interface Story {
  id: string;
  user_id: string;
  title: string;
  description: string;
  image_url: string;
  tree_type: string;
  latitude: number | null;
  longitude: number | null;
  location_label: string | null;
  likes_count: number;
  comments_count: number;
  status: StoryStatus;
  featured: boolean;
  created_at: string;
  profiles?: Profile;
  liked_by_me?: boolean;
}

export interface TreeUpdate {
  id: string;
  story_id: string;
  user_id: string;
  image_url: string | null;
  growth_note: string;
  created_at: string;
}

export interface Comment {
  id: string;
  user_id: string;
  story_id: string;
  content: string;
  created_at: string;
  profiles?: Profile;
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string | null;
  xp_required: number;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  link: string | null;
  read: boolean;
  created_at: string;
}

export interface StoryInsert {
  title: string;
  description: string;
  image_url: string;
  tree_type: string;
  latitude?: number | null;
  longitude?: number | null;
  location_label?: string | null;
}
