export interface College {
  id: number;
  name: string;
  location: string;
  district: string;
  latitude: number;
  longitude: number;
  courses: string;
  fees: string;
  placement_rate: string;
  scholarships: string;
  website: string;
}

export interface User {
  id: number;
  username: string;
  role: string;
}

export interface ChatMessage {
  id: number;
  user_id: number;
  message: string;
  is_bot: boolean;
  timestamp: string;
}
