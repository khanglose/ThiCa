import type { Poem, User, Comment, Notification, PendingPoem, ReportedUser } from './poetryTypes';

export const CURRENT_USER: User = {
  id: 'current_user_1',
  username: 'minh_vu',
  displayName: 'Minh Vũ',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
  bio: 'Kẻ lữ hành đi tìm vần điệu ẩn giấu trong gió ngàn và mây xa. Thơ là hơi thở của tâm hồn.',
  followersCount: 1284,
  followingCount: 456,
  poemsCount: 84,
  coverImage: '/src/assets/images/poet_cover_ink_wash_1784110470062.jpg',
  isVerified: true
};

export const INITIAL_USERS: User[] = [
  CURRENT_USER,
  {
    id: 'author_nam_cao',
    username: 'nam_cao_tho',
    displayName: 'Nam Cao',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
    bio: 'Yêu những ngày xưa cũ, tiếng lá rơi thềm nhà và ngọn nến mờ sương.',
    followersCount: 890,
    followingCount: 120,
    poemsCount: 32,
    isVerified: true
  },
  {
    id: 'author_huy_can',
    username: 'huy_can_modern',
    displayName: 'Huy Cận',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    bio: 'Sóng tràng giang buồn điệp điệp, con thuyền xuôi mái nước song song.',
    followersCount: 2300,
    followingCount: 150,
    poemsCount: 120,
    isVerified: true
  },
  {
    id: 'author_xuan_dieu',
    username: 'xuan_dieu_love',
    displayName: 'Xuân Diệu',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
    bio: 'Tôi khờ khạo lắm, ngu ngơ quá / Chỉ biết yêu thôi, chả biết gì.',
    followersCount: 4120,
    followingCount: 340,
    poemsCount: 215,
    isVerified: true
  },
  {
    id: 'author_han_mac_tu',
    username: 'han_mac_tu_trang',
    displayName: 'Hàn Mặc Tử',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces',
    bio: 'Trăng nằm sóng soài trên cành liễu / Chờ gió đông về để lả lơi.',
    followersCount: 3500,
    followingCount: 89,
    poemsCount: 94,
    isVerified: true
  }
];

export const INITIAL_POEMS: Poem[] = [
  {
    id: 'poem_1',
    title: 'Mùa Cũ Nhắc Tên',
    authorId: 'author_nam_cao',
    authorName: 'Nam Cao',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
    content: `Nắng rớt bên thềm vạt cỏ khô,
Chiều buông khói nhạt phủ sương mờ.
Người đi tìm lại trang thư cũ,
Chỉ thấy rêu phong phủ bến bờ.

Thuở ấy môi mềm trao chén rượu,
Mắt sầu chưa nhuốm vệt sầu thơ.
Bàn tay ai nắm giờ xa vắng,
Một dải tơ lòng buộc hững hờ.

Hỏi gió heo may về ngõ vắng,
Có mang theo chút vị ngày xưa?
Hay chỉ còn đây tàn tro lạnh,
Tiếng guốc khua giòn dưới hạt mưa.`,
    genre: 'Thất ngôn',
    createdAt: '2026-07-14T15:30:00Z',
    tags: ['ThơMới', 'CổĐiển', 'TìnhYêu', 'KỷNiệm'],
    likesCount: 245,
    commentsCount: 18,
    sharesCount: 34,
    bookmarksCount: 89,
    isLiked: false,
    isBookmarked: false,
    isFeatured: true
  },
  {
    id: 'poem_2',
    title: 'Gió Mùa Sang',
    authorId: 'author_huy_can',
    authorName: 'Huy Cận',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    content: `Cây bàng rụng lá xuống sân rêu
Gió thổi hiu hiu khói lam chiều
Có gã thư sinh ngừng tay viết
Mơ màng nghe tiếng sáo phiêu diêu.

Sông dài nước chảy lững lờ trôi
Cánh hạc bay ngang tận cuối trời
Người đi viễn xứ mười năm ấy
Có nhớ vầng trăng lơ lửng trôi?`,
    genre: 'Tự do',
    createdAt: '2026-07-14T08:15:00Z',
    tags: ['ThiênNhiên', 'HoàiNiệm', 'TựDo'],
    likesCount: 189,
    commentsCount: 12,
    sharesCount: 14,
    bookmarksCount: 45,
    isLiked: true,
    isBookmarked: false
  },
  {
    id: 'poem_3',
    title: 'Đêm Sài Gòn',
    authorId: 'current_user_1',
    authorName: 'Minh Vũ',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
    content: `Phố lên đèn, vạt mưa nhạt nhòa bay,
Góc quán cũ cà phê nhỏ giọt sầu.
Tiếng nhạc Trịnh trầm luân qua kẽ lá,
Sài Gòn đêm nay ướt mái đầu.

Dòng người qua vội vã dưới đèn khuya,
Những ánh mắt nhìn nhau rồi rẽ lối.
Ta một mình gom nhặt mảnh trăng rơi,
Nghe tiếng thở dài của đêm tối.`,
    genre: 'Tự do',
    createdAt: '2026-07-13T20:45:00Z',
    tags: ['TâmSự', 'SàiGòn', 'ĐêmKhuya'],
    likesCount: 412,
    commentsCount: 28,
    sharesCount: 89,
    bookmarksCount: 112,
    isLiked: true,
    isBookmarked: true
  },
  {
    id: 'poem_4',
    title: 'Hạt Mưa Đầu Mùa',
    authorId: 'author_xuan_dieu',
    authorName: 'Xuân Diệu',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
    content: `Trời bỗng đổ cơn giông rào rạt,
Gió cuốn mây về mờ mịt lối.
Hạt mưa tinh nghịch rơi trên tóc,
Hương đất nồng nàn dậy khắp nơi.

Mưa rơi gột rửa niềm đau cũ,
Cho lá cành non hé nụ cười.
Anh muốn cùng em đi dưới lối,
Nhìn mưa rơi ướt cả cuộc đời.`,
    genre: 'Tự do',
    createdAt: '2026-07-12T10:00:00Z',
    tags: ['TìnhYêu', 'Mưa', 'LãngMạn'],
    likesCount: 350,
    commentsCount: 42,
    sharesCount: 56,
    bookmarksCount: 134,
    isLiked: false,
    isBookmarked: false
  }
];

export const INITIAL_COMMENTS: Record<string, Comment[]> = {
  'poem_1': [
    {
      id: 'cmt_1',
      poemId: 'poem_1',
      userId: 'author_huy_can',
      userName: 'Huy Cận',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
      content: 'Bài thơ mang đậm phong vị hoài cổ, nhạc điệu nhịp nhàng trầm bổng tuyệt vời! Câu "Một dải tơ lòng buộc hững hờ" làm lay động lòng người sâu sắc.',
      createdAt: '2026-07-14T16:00:00Z',
      likes: 45,
      isLiked: true,
      replies: [
        {
          id: 'rep_1',
          userId: 'author_nam_cao',
          userName: 'Nam Cao',
          userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
          content: 'Kính cảm ơn thi huynh đã đồng cảm. Những vần thơ này được viết vào một chiều lộng gió đầu đông.',
          createdAt: '2026-07-14T16:15:00Z',
          likes: 12,
          isLiked: false
        }
      ]
    },
    {
      id: 'cmt_2',
      poemId: 'poem_1',
      userId: 'current_user_1',
      userName: 'Minh Vũ',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces',
      content: 'Chất thơ cổ điển mà dạt dào cảm xúc. Cách ngắt nhịp 4/3 truyền thống nhưng không hề gò bó.',
      createdAt: '2026-07-14T17:30:00Z',
      likes: 28,
      isLiked: false
    }
  ],
  'poem_3': [
    {
      id: 'cmt_3',
      poemId: 'poem_3',
      userId: 'author_xuan_dieu',
      userName: 'Xuân Diệu',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
      content: 'Sài Gòn trong mắt thi hữu thật buồn nhưng cũng thật ấm áp. Tiếng cà phê rơi như những nhịp đập thầm lặng.',
      createdAt: '2026-07-14T02:00:00Z',
      likes: 38,
      isLiked: true
    }
  ]
};

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_1',
    type: 'like',
    userId: 'author_huy_can',
    userName: 'Huy Cận',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    actionText: 'đã thích tác phẩm của bạn',
    targetId: 'poem_3',
    targetTitle: 'Đêm Sài Gòn',
    createdAt: '2026-07-14T18:00:00Z',
    isRead: false
  },
  {
    id: 'notif_2',
    type: 'comment',
    userId: 'author_xuan_dieu',
    userName: 'Xuân Diệu',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
    actionText: 'đã bình luận về tác phẩm',
    targetId: 'poem_3',
    targetTitle: 'Đêm Sài Gòn',
    createdAt: '2026-07-14T02:00:00Z',
    isRead: false
  },
  {
    id: 'notif_3',
    type: 'follow',
    userId: 'author_han_mac_tu',
    userName: 'Hàn Mặc Tử',
    userAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces',
    actionText: 'đã bắt đầu theo dõi bạn',
    createdAt: '2026-07-13T12:00:00Z',
    isRead: true
  }
];

export const INITIAL_PENDING_POEMS: PendingPoem[] = [
  {
    id: 'pend_1',
    title: 'Vịnh Trăng Khuyết',
    authorName: 'Sương Giang',
    genre: 'Thất ngôn',
    content: `Vành trăng ai xẻ xéo chân mây
Nửa khuyết hoài trông rặng liễu gầy
Gió thổi lạnh lùng sương điểm bạc
Tình xưa gửi lại chốn trần ai.`,
    submittedAt: '2026-07-14T19:00:00Z'
  },
  {
    id: 'pend_2',
    title: 'Khói Sương Chiều Biển',
    authorName: 'Hải Hà',
    genre: 'Tự do',
    content: `Sóng xô bờ cát trắng trôi nhanh
Chiều nay bờ biển lộng gió lành
Mây mờ giăng lối chân trời rộng
Thuyền ai neo đậu bóng trăng thanh.`,
    submittedAt: '2026-07-14T20:30:00Z'
  }
];

export const INITIAL_REPORTED_USERS: ReportedUser[] = [
  {
    id: 'rep_u_1',
    username: 'clone_poetry_99',
    displayName: 'Người Dùng Spam',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=faces',
    reason: 'Đăng bình luận quảng cáo rác nhiều lần dưới các tác phẩm',
    reportsCount: 14
  }
];

export const TODAY_QUOTE = {
  quote: "Có những ngày sương mù phủ lối cũ, ta ngồi ghép vần thơ đợi mặt trời.",
  author: "Huy Cận",
  poemSource: "Lời Thu Sầu"
};

export const TRENDING_TAGS = [
  { name: '#ThơMới', count: 1240 },
  { name: '#TựDo', count: 982 },
  { name: '#HaikuViệt', count: 456 },
  { name: '#TâmSự', count: 1540 },
  { name: '#LụcBátĐồngQuê', count: 320 }
];

export const CONTEST_BANNER = {
  title: "Cuộc thi Thơ Tháng 12: 'Hương Vị Mùa Đông'",
  description: "Gửi gắm hơi lạnh đầu mùa, những kỉ niệm ấm áp và tách trà nghi ngút khói vào những dòng vần đầy xúc cảm.",
  prize: "Giải thưởng lên tới 5.000.000đ và ấn bản Tuyển tập đặc biệt của Thi Nhạc.",
  deadline: "Hạn chót: 30/12/2026"
};
