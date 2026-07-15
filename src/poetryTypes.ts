export type User = {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  poemsCount: number;
  coverImage?: string;
  isVerified?: boolean;
};

export type Comment = {
  id: string;
  poemId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
  replies?: CommentReply[];
};

export type CommentReply = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
};

export type Poem = {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  genre: string; // e.g. "Lục bát", "Tự do", "Thất ngôn", "Haiku Việt", "Khác"
  createdAt: string;
  tags: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  bookmarksCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  isFeatured?: boolean;
  bgStyle?: string; // e.g. "light", "dark", "sepia"
};

export type Notification = {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'contest';
  userId: string;
  userName: string;
  userAvatar: string;
  actionText: string;
  targetId?: string; // e.g. poemId
  targetTitle?: string;
  createdAt: string;
  isRead: boolean;
};

export type AdminStats = {
  newUsers: number;
  newPoems: number;
  interactions: number;
  avgReadingTime: string;
};

export type PendingPoem = {
  id: string;
  title: string;
  authorName: string;
  genre: string;
  content: string;
  submittedAt: string;
};

export type ReportedUser = {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  reason: string;
  reportsCount: number;
};
