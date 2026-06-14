// CityBrowse 城阅 - Mock Data & State Management

const AppData = {
  // Current User
  currentUser: {
    id: 'user_001',
    nickname: '阅读爱好者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=reader',
    phone: '138****8888',
    isMerchant: false
  },

  // Spaces (阅读空间 - 北京市海淀区)
  spaces: [
    {
      id: 'space_001',
      name: '中关村图书大厦',
      address: '北京市海淀区中关村大街28号',
      lat: 39.9842,
      lng: 116.3068,
      hours: '09:00-21:00',
      phone: '010-82727398',
      cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=300&fit=crop',
      rating: 4.6,
      tags: ['书店', '学术', '教辅', '自习'],
      hasActivity: true,
      description: '中关村地区最大的综合性书店，涵盖各类图书，学习氛围浓厚。'
    },
    {
      id: 'space_002',
      name: '万圣书园',
      address: '北京市海淀区成府路蓝旗营',
      lat: 39.9924,
      lng: 116.3162,
      hours: '10:00-21:00',
      phone: '010-62751801',
      cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=300&fit=crop',
      rating: 4.8,
      tags: ['独立书店', '学术', '人文社科', '安静'],
      hasActivity: true,
      description: '北大清华附近的人文社科书店，知识人的精神家园。'
    },
    {
      id: 'space_003',
      name: '三联韬奋书店(海淀店)',
      address: '北京市海淀区海淀黄庄地铁站B口',
      lat: 39.9865,
      lng: 116.3052,
      hours: '09:00-22:00',
      phone: '010-62629499',
      cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
      rating: 4.7,
      tags: ['书店', '咖啡', '24小时', '文化沙龙'],
      hasActivity: true,
      description: '24小时营业的文化地标，为夜读者提供静谧空间。'
    },
    {
      id: 'space_004',
      name: 'Page One(颐堤港店)',
      address: '北京市海淀区酒仙桥路18号颐堤港',
      lat: 39.9982,
      lng: 116.4756,
      hours: '10:00-22:00',
      phone: '010-84322660',
      cover: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=300&fit=crop',
      rating: 4.5,
      tags: ['书店', '设计', '艺术', '咖啡'],
      hasActivity: true,
      description: '融合艺术与设计的精品书店，空间设计现代感十足。'
    },
    {
      id: 'space_005',
      name: '言几又(中关村店)',
      address: '北京市海淀区中关村大街15号中关村广场',
      lat: 39.9858,
      lng: 116.3035,
      hours: '10:00-22:00',
      phone: '010-82486088',
      cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
      rating: 4.4,
      tags: ['书店', '咖啡', '文创', '亲子'],
      hasActivity: true,
      description: '集阅读、咖啡、文创于一体的复合文化空间。'
    },
    {
      id: 'space_006',
      name: '国家图书馆',
      address: '北京市海淀区中关村南大街33号',
      lat: 39.9756,
      lng: 116.3188,
      hours: '08:30-21:00',
      phone: '010-88545426',
      cover: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop',
      rating: 4.9,
      tags: ['图书馆', '自习', '学术', '安静'],
      hasActivity: false,
      description: '中国国家图书馆，亚洲规模最大的图书馆，知识的海洋。'
    },
    {
      id: 'space_007',
      name: '西西弗书店(华润五彩城店)',
      address: '北京市海淀区清河中街68号华润五彩城',
      lat: 40.0425,
      lng: 116.3289,
      hours: '10:00-22:00',
      phone: '010-82816866',
      cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=300&fit=crop',
      rating: 4.5,
      tags: ['书店', '咖啡', '文创', '亲子'],
      hasActivity: true,
      description: '连锁精品书店，温馨的阅读环境，适合家庭阅读。'
    },
    {
      id: 'space_008',
      name: '字里行间(中关村店)',
      address: '北京市海淀区中关村大街19号新中关大厦',
      lat: 39.9845,
      lng: 116.3075,
      hours: '10:00-22:00',
      phone: '010-82486886',
      cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
      rating: 4.3,
      tags: ['书店', '咖啡', '简餐', '自习'],
      hasActivity: false,
      description: '集阅读与餐饮于一体的休闲空间，适合短暂停留阅读。'
    },
    {
      id: 'space_009',
      name: '北京大学图书馆',
      address: '北京市海淀区颐和园路5号北京大学内',
      lat: 39.9972,
      lng: 116.3118,
      hours: '07:30-22:30',
      phone: '010-62753533',
      cover: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
      rating: 4.8,
      tags: ['图书馆', '学术', '古籍', '安静'],
      hasActivity: false,
      description: '亚洲高校最大的图书馆之一，学术氛围浓厚。'
    },
    {
      id: 'space_010',
      name: '清华大学图书馆',
      address: '北京市海淀区清华园1号清华大学内',
      lat: 40.0028,
      lng: 116.3197,
      hours: '08:00-22:30',
      phone: '010-62782017',
      cover: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&h=300&fit=crop',
      rating: 4.9,
      tags: ['图书馆', '学术', '研究', '安静'],
      hasActivity: true,
      description: '百年学府的知识殿堂，建筑典雅，藏书丰富。'
    }
  ],

  // Events (活动 - 海淀区)
  events: [
    {
      id: 'event_001',
      spaceId: 'space_002',
      spaceName: '万圣书园',
      title: '当代文学前沿：青年作家沙龙',
      date: '2024-07-20',
      time: '15:00-17:00',
      maxParticipants: 30,
      registered: 24,
      description: '邀请三位新锐作家分享创作心得，探讨当代文学发展趋势。',
      cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '读书会'
    },
    {
      id: 'event_002',
      spaceId: 'space_003',
      spaceName: '三联韬奋书店(海淀店)',
      title: '人工智能与未来阅读',
      date: '2024-07-22',
      time: '19:00-21:00',
      maxParticipants: 50,
      registered: 48,
      description: 'AI专家解读人工智能对阅读方式和出版行业的影响。',
      cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '讲座'
    },
    {
      id: 'event_003',
      spaceId: 'space_001',
      spaceName: '中关村图书大厦',
      title: '考研备考经验分享会',
      date: '2024-07-21',
      time: '14:00-16:00',
      maxParticipants: 40,
      registered: 35,
      description: '邀请高分考研学子分享备考心得和学习方法。',
      cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '讲座'
    },
    {
      id: 'event_004',
      spaceId: 'space_005',
      spaceName: '言几又(中关村店)',
      title: '绘本共读：走进奇妙的童话王国',
      date: '2024-07-23',
      time: '10:00-11:30',
      maxParticipants: 20,
      registered: 12,
      description: '周末亲子阅读时光，专业绘本老师带领孩子探索童话世界。',
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '亲子'
    },
    {
      id: 'event_005',
      spaceId: 'space_004',
      spaceName: 'Page One(颐堤港店)',
      title: '设计思维工作坊：从阅读到创作',
      date: '2024-07-25',
      time: '14:00-17:00',
      maxParticipants: 25,
      registered: 25,
      description: '结合阅读与设计，学习如何从书籍中汲取创作灵感。',
      cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop',
      status: 'full',
      type: '工作坊'
    },
    {
      id: 'event_006',
      spaceId: 'space_010',
      spaceName: '清华大学图书馆',
      title: '古籍保护与数字化',
      date: '2024-07-24',
      time: '14:00-16:00',
      maxParticipants: 35,
      registered: 28,
      description: '清华大学图书馆古籍专家讲解古籍保护技术与数字化成果。',
      cover: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '讲座'
    },
    {
      id: 'event_007',
      spaceId: 'space_007',
      spaceName: '西西弗书店(华润五彩城店)',
      title: '暑期亲子阅读计划启动仪式',
      date: '2024-07-26',
      time: '10:00-11:30',
      maxParticipants: 30,
      registered: 18,
      description: '为孩子们开启暑假阅读之旅，赠送精美图书礼包。',
      cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=250&fit=crop',
      status: 'upcoming',
      type: '亲子'
    }
  ],

  // Reviews (评价)
  reviews: [
    {
      id: 'review_001',
      spaceId: 'space_001',
      userId: 'user_002',
      userName: '文艺青年小王',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
      rating: 5,
      tags: ['氛围极佳', '海景很美', '选书用心'],
      content: '面朝大海，春暖花开。这里不仅是书店，更是一种生活方式的呈现。',
      images: [
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=200&h=200&fit=crop'
      ],
      date: '2024-07-10'
    },
    {
      id: 'review_002',
      spaceId: 'space_002',
      userId: 'user_003',
      userName: '城市探索者',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=explorer',
      rating: 4,
      tags: ['建筑漂亮', '适合拍照', '咖啡一般'],
      content: '书店本身就是一件艺术品，每一处角落都很出片。',
      images: [],
      date: '2024-07-08'
    },
    {
      id: 'review_003',
      spaceId: 'space_004',
      userId: 'user_004',
      userName: '学术派老张',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang',
      rating: 5,
      tags: ['学术氛围浓', '选书专业', '安静'],
      content: '先锋书店的选书品味无可挑剔，是爱书人的天堂。',
      images: [],
      date: '2024-07-05'
    }
  ],

  // Registrations (报名记录)
  registrations: [
    {
      id: 'reg_001',
      eventId: 'event_001',
      userId: 'user_001',
      time: '2024-07-15 10:30',
      status: 'confirmed'
    },
    {
      id: 'reg_002',
      eventId: 'event_003',
      userId: 'user_001',
      time: '2024-07-14 16:20',
      status: 'confirmed'
    }
  ],

  // Favorites (收藏)
  favorites: ['space_001', 'space_004'],

  // Messages (消息)
  messages: [
    {
      id: 'msg_001',
      type: 'event_reminder',
      title: '活动提醒',
      content: '您报名的「与海风共读：夏日读书会」将于明天开始',
      time: '2024-07-19 09:00',
      read: false
    },
    {
      id: 'msg_002',
      type: 'system',
      title: '系统通知',
      content: '欢迎来到城阅！开始探索身边的阅读空间吧～',
      time: '2024-07-01 10:00',
      read: true
    }
  ],

  // Merchant Data (商家数据)
  merchantStats: {
    views: 1256,
    registrations: 89,
    newReviews: 12,
    weeklyViews: [320, 450, 380, 520, 486, 1256, 0]
  },

  // Helper Functions
  getSpaceById(id) {
    return this.spaces.find(s => s.id === id);
  },

  getEventById(id) {
    return this.events.find(e => e.id === id);
  },

  getEventsBySpaceId(spaceId) {
    return this.events.filter(e => e.spaceId === spaceId);
  },

  getReviewsBySpaceId(spaceId) {
    return this.reviews.filter(r => r.spaceId === spaceId);
  },

  isFavorite(spaceId) {
    return this.favorites.includes(spaceId);
  },

  getRegistrationByEventId(eventId) {
    return this.registrations.find(r => r.eventId === eventId && r.userId === this.currentUser.id);
  },

  getUserRegistrations() {
    return this.registrations.filter(r => r.userId === this.currentUser.id);
  },

  getUserReviews() {
    return this.reviews.filter(r => r.userId === this.currentUser.id);
  },

  getUnreadCount() {
    return this.messages.filter(m => !m.read).length;
  }
};

// State Management
const State = {
  data: AppData,

  listeners: [],

  subscribe(fn) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  },

  notify() {
    this.listeners.forEach(fn => fn());
  },

  toggleFavorite(spaceId) {
    const idx = this.data.favorites.indexOf(spaceId);
    if (idx > -1) {
      this.data.favorites.splice(idx, 1);
    } else {
      this.data.favorites.push(spaceId);
    }
    this.notify();
  },

  registerEvent(eventId) {
    const event = this.data.getEventById(eventId);
    if (event && event.registered < event.maxParticipants) {
      this.data.registrations.push({
        id: 'reg_' + Date.now(),
        eventId,
        userId: this.data.currentUser.id,
        time: new Date().toLocaleString('zh-CN'),
        status: 'confirmed'
      });
      event.registered++;
      this.notify();
      return true;
    }
    return false;
  },

  cancelRegistration(eventId) {
    const idx = this.data.registrations.findIndex(
      r => r.eventId === eventId && r.userId === this.data.currentUser.id
    );
    if (idx > -1) {
      const event = this.data.getEventById(eventId);
      if (event) event.registered--;
      this.data.registrations.splice(idx, 1);
      this.notify();
      return true;
    }
    return false;
  },

  addReview(review) {
    this.data.reviews.unshift({
      id: 'review_' + Date.now(),
      ...review,
      userId: this.data.currentUser.id,
      userName: this.data.currentUser.nickname,
      userAvatar: this.data.currentUser.avatar,
      date: new Date().toLocaleDateString('zh-CN')
    });
    this.notify();
  },

  publishEvent(eventData) {
    const newEvent = {
      id: 'event_' + Date.now(),
      ...eventData,
      registered: 0,
      status: 'upcoming'
    };
    this.data.events.push(newEvent);
    const space = this.data.getSpaceById(eventData.spaceId);
    if (space) space.hasActivity = true;
    this.notify();
    return newEvent;
  },

  markMessagesRead() {
    this.data.messages.forEach(m => m.read = true);
    this.notify();
  }
};

// Export for use in other files
window.AppData = AppData;
window.State = State;
