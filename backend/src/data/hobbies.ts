export interface Hobby { id: string; en: string; cn: string; emoji: string; }

export const HOBBIES: Hobby[] = [
  { id: 'specialty-coffee', en: 'Specialty Coffee', cn: '精品咖啡', emoji: '☕' },
  { id: 'climbing', en: 'Climbing', cn: '攀岩', emoji: '🧗' },
  { id: 'hiking', en: 'Hiking & Nature', cn: '徒步', emoji: '🥾' },
  { id: 'board-games', en: 'Board Games', cn: '桌游', emoji: '🎲' },
  { id: 'reading', en: 'Reading', cn: '阅读', emoji: '📖' },
  { id: 'art-museums', en: 'Art & Museums', cn: '艺术', emoji: '🎨' },
  { id: 'live-music', en: 'Live Music', cn: '现场音乐', emoji: '🎸' },
  { id: 'cooking', en: 'Cooking', cn: '做饭', emoji: '🍳' },
  { id: 'photography', en: 'Photography', cn: '摄影', emoji: '📷' },
  { id: 'fitness', en: 'Fitness', cn: '健身', emoji: '💪' },
  { id: 'travel', en: 'Travel', cn: '旅行', emoji: '✈️' },
  { id: 'tech', en: 'Technology', cn: '科技', emoji: '💻' },
  { id: 'movies', en: 'Movies & Series', cn: '影视', emoji: '🎬' },
  { id: 'volunteering', en: 'Volunteering', cn: '志愿', emoji: '🤝' },
  { id: 'yoga', en: 'Yoga & Meditation', cn: '瑜伽', emoji: '🧘' },
  { id: 'dancing', en: 'Dancing', cn: '舞蹈', emoji: '💃' },
  { id: 'writing', en: 'Writing', cn: '写作', emoji: '✍️' },
  { id: 'languages', en: 'Languages', cn: '语言', emoji: '🗣️' },
  { id: 'startups', en: 'Startups', cn: '创业', emoji: '🚀' },
  { id: 'investing', en: 'Investing & VC', cn: '投资', emoji: '📈' },
  { id: 'gaming', en: 'Gaming', cn: '游戏', emoji: '🎮' },
  { id: 'cycling', en: 'Cycling', cn: '骑行', emoji: '🚴' },
  { id: 'tea-house', en: 'Tea Houses', cn: '茶馆', emoji: '🍵' },
  { id: 'film-photography', en: 'Film Photography', cn: '胶片', emoji: '🎞️' },
];

export const HOBBIES_BY_ID: Record<string, Hobby> = Object.fromEntries(HOBBIES.map(h => [h.id, h]));
