import type { TwitterAccount, BotAccount } from '../stores/twitters'

// 默认账号数据 - 符合Twitter实际ID格式的15位数字ID
const defaultTwitterAccounts: TwitterAccount[] = [
  // 追踪账号（2个，数据更合理自然）
  {
    id: '998877665544332',
    username: 'Kurtinft',
    profileImage: 'https://randomuser.me/api/portraits/men/45.jpg',
    isActive: true,
    followerCount: 87342,
    followingCount: 287,
    tweetCount: 12587,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['国际新闻', '政治分析', '地缘政治'],
    country: '美国',
    politicalOrientation: '中立',
    persona: 'observer',
    tone: 'objective',
    accountType: 'tracking'
  },
  {
    id: '887766554433221',
    username: 'bitnft_xyf',
    profileImage: 'https://randomuser.me/api/portraits/women/38.jpg',
    isActive: true,
    followerCount: 127624,
    followingCount: 523,
    tweetCount: 18923,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['科技产业', '人工智能', '商业动态'],
    country: '英国',
    politicalOrientation: '中立',
    persona: 'techReviewer',
    tone: 'professional',
    accountType: 'tracking'
  },
  // 普通账号
  {
    id: '123456789012345',
    username: 'TechTrendsDaily',
    profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    isActive: true,
    followerCount: 15200,
    followingCount: 890,
    tweetCount: 3200,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['科技', '创新'],
    country: '美国',
    politicalOrientation: '中立',
    persona: 'techReviewer',
    tone: 'professional',
    accountType: 'normal'
  },
  {
    id: '234567890123456',
    username: 'BusinessInsights',
    profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
    isActive: true,
    followerCount: 28700,
    followingCount: 1200,
    tweetCount: 4500,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['商业', '金融'],
    country: '英国',
    politicalOrientation: '支持美国',
    persona: 'financeAnalyst',
    tone: 'rational',
    accountType: 'normal'
  },
  {
    id: '345678901234567',
    username: 'DataAnalyticsPro',
    profileImage: 'https://randomuser.me/api/portraits/men/67.jpg',
    isActive: false,
    followerCount: 12500,
    followingCount: 680,
    tweetCount: 2100,
    lastSyncedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    focusArea: ['数据分析', '人工智能'],
    country: '加拿大',
    politicalOrientation: '中立',
    persona: 'techReviewer',
    tone: 'objective',
    accountType: 'normal'
  },
  {
    id: '456789012345678',
    username: 'DigitalMarketingHub',
    profileImage: 'https://randomuser.me/api/portraits/women/29.jpg',
    isActive: true,
    followerCount: 34600,
    followingCount: 1890,
    tweetCount: 5700,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['数字营销', '社交媒体'],
    country: '澳大利亚',
    politicalOrientation: '支持美国',
    persona: 'socialAnalyst',
    tone: 'humorous',
    accountType: 'normal'
  },
  {
    id: '567890123456789',
    username: 'CreativeContentLab',
    profileImage: 'https://randomuser.me/api/portraits/men/88.jpg',
    isActive: true,
    followerCount: 19800,
    followingCount: 920,
    tweetCount: 3800,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['创意', '内容创作'],
    country: '法国',
    politicalOrientation: '中立',
    persona: 'cultureCritic',
    tone: 'humorous',
    accountType: 'normal'
  },
  {
    id: '678901234567890',
    username: 'SocialMediaGuru',
    profileImage: 'https://randomuser.me/api/portraits/women/56.jpg',
    isActive: false,
    followerCount: 8900,
    followingCount: 750,
    tweetCount: 1950,
    lastSyncedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    focusArea: ['社交媒体', '品牌建设'],
    country: '德国',
    politicalOrientation: '中立',
    persona: 'socialAnalyst',
    tone: 'professional',
    accountType: 'normal'
  },
  {
    id: '789012345678901',
    username: 'UXDesignerPro',
    profileImage: 'https://randomuser.me/api/portraits/men/41.jpg',
    isActive: true,
    followerCount: 22300,
    followingCount: 1050,
    tweetCount: 4100,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['用户体验', '设计'],
    country: '日本',
    politicalOrientation: '支持美国',
    persona: 'techReviewer',
    tone: 'professional',
    accountType: 'normal'
  },
  {
    id: '890123456789012',
    username: 'ContentStrategyExpert',
    profileImage: 'https://randomuser.me/api/portraits/women/33.jpg',
    isActive: true,
    followerCount: 28700,
    followingCount: 1320,
    tweetCount: 6400,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['内容策略', 'SEO'],
    country: '新加坡',
    politicalOrientation: '中立',
    persona: 'socialAnalyst',
    tone: 'rational',
    accountType: 'normal'
  },
  // 新增账号
  {
    id: '901234567890123',
    username: 'AIResearcher',
    profileImage: 'https://randomuser.me/api/portraits/men/52.jpg',
    isActive: true,
    followerCount: 31200,
    followingCount: 1580,
    tweetCount: 5800,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['人工智能', '机器学习'],
    country: '中国',
    politicalOrientation: '支持中国',
    persona: 'techReviewer',
    tone: 'rational',
    accountType: 'normal'
  },
  {
    id: '012345678901234',
    username: 'EcommerceStrategist',
    profileImage: 'https://randomuser.me/api/portraits/women/67.jpg',
    isActive: true,
    followerCount: 17500,
    followingCount: 980,
    tweetCount: 3400,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['电子商务', '营销策略'],
    country: '韩国',
    politicalOrientation: '支持美国',
    persona: 'financeAnalyst',
    tone: 'professional',
    accountType: 'normal'
  },
  {
    id: '111222333444555',
    username: 'TechStartupFounder',
    profileImage: 'https://randomuser.me/api/portraits/men/23.jpg',
    isActive: false,
    followerCount: 9800,
    followingCount: 430,
    tweetCount: 2100,
    lastSyncedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    focusArea: ['创业', '科技'],
    country: '印度',
    politicalOrientation: '不支持印度',
    persona: 'techReviewer',
    tone: 'critical',
    accountType: 'normal'
  },
  {
    id: '222333444555666',
    username: 'ContentCreationTips',
    profileImage: 'https://randomuser.me/api/portraits/women/41.jpg',
    isActive: true,
    followerCount: 25600,
    followingCount: 1140,
    tweetCount: 4800,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['内容创作', '写作'],
    country: '巴西',
    politicalOrientation: '中立',
    persona: 'cultureCritic',
    tone: 'humorous',
    accountType: 'normal'
  },
  {
    id: '333444555666777',
    username: 'SEOExpert',
    profileImage: 'https://randomuser.me/api/portraits/men/75.jpg',
    isActive: true,
    followerCount: 18900,
    followingCount: 870,
    tweetCount: 3900,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['SEO', '数字营销'],
    country: '俄罗斯',
    politicalOrientation: '支持中国',
    persona: 'socialAnalyst',
    tone: 'professional',
    accountType: 'normal'
  },
  {
    id: '444555666777888',
    username: 'BrandConsultant',
    profileImage: 'https://randomuser.me/api/portraits/women/55.jpg',
    isActive: false,
    followerCount: 7600,
    followingCount: 540,
    tweetCount: 1700,
    lastSyncedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    focusArea: ['品牌咨询', '市场营销'],
    country: '意大利',
    politicalOrientation: '中立',
    persona: 'socialAnalyst',
    tone: 'professional'
  },
  {
    id: '555666777888999',
    username: 'DigitalTrends',
    profileImage: 'https://randomuser.me/api/portraits/men/38.jpg',
    isActive: true,
    followerCount: 34200,
    followingCount: 2100,
    tweetCount: 7200,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['数字趋势', '科技'],
    country: '美国',
    politicalOrientation: '支持美国',
    persona: 'techReviewer',
    tone: 'rational',
    accountType: 'normal'
  },
  {
    id: '666777888999000',
    username: 'SocialMediaCoach',
    profileImage: 'https://randomuser.me/api/portraits/women/29.jpg',
    isActive: true,
    followerCount: 22800,
    followingCount: 950,
    tweetCount: 4600,
    lastSyncedAt: new Date().toISOString(),
    focusArea: ['社交媒体', '个人品牌'],
    country: '西班牙',
    politicalOrientation: '中立',
    persona: 'socialAnalyst',
    tone: 'humorous',
    accountType: 'normal'
  }
]

const defaultBotAccounts: BotAccount[] = [
  {
    id: 'bot-202401-001',
    username: 'ContentMonitorBot',
    isActive: true
  },
  {
    id: 'bot-202401-002',
    username: 'EngagementTrackerBot',
    isActive: true
  },
  {
    id: 'bot-202402-001',
    username: 'AutoResponderBot',
    isActive: false
  },
  {
    id: 'bot-202402-002',
    username: 'TrendAnalyzerBot',
    isActive: true
  },
  {
    id: 'bot-202403-001',
    username: 'ScheduledPosterBot',
    isActive: true
  },
  {
    id: 'bot-202403-002',
    username: 'HashtagResearchBot',
    isActive: false
  },
  {
    id: 'bot-202404-001',
    username: 'CompetitorTrackerBot',
    isActive: true
  }
]

// 存储键名
const TWITTER_ACCOUNTS_KEY = 'twitter_accounts'
const BOT_ACCOUNTS_KEY = 'bot_accounts'

// 初始化存储
export function initializeStorage(forceReset: boolean = false): void {
  if (forceReset || !localStorage.getItem(TWITTER_ACCOUNTS_KEY)) {
    localStorage.setItem(TWITTER_ACCOUNTS_KEY, JSON.stringify(defaultTwitterAccounts))
  }
  
  if (forceReset || !localStorage.getItem(BOT_ACCOUNTS_KEY)) {
    localStorage.setItem(BOT_ACCOUNTS_KEY, JSON.stringify(defaultBotAccounts))
  }
}

// Twitter账号管理
export function getTwitterAccounts(): TwitterAccount[] {
  const data = localStorage.getItem(TWITTER_ACCOUNTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveTwitterAccounts(accounts: TwitterAccount[]): void {
  localStorage.setItem(TWITTER_ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function addTwitterAccount(account: TwitterAccount): void {
  const accounts = getTwitterAccounts()
  accounts.push(account)
  saveTwitterAccounts(accounts)
}

export function updateTwitterAccount(id: string, updates: Partial<TwitterAccount>): void {
  const accounts = getTwitterAccounts()
  const index = accounts.findIndex(acc => acc.id === id)
  if (index !== -1) {
    accounts[index] = { ...accounts[index], ...updates }
    saveTwitterAccounts(accounts)
  }
}

export function deleteTwitterAccount(id: string): void {
  const accounts = getTwitterAccounts().filter(acc => acc.id !== id)
  saveTwitterAccounts(accounts)
}

// Bot账号管理
export function getBotAccounts(): BotAccount[] {
  const data = localStorage.getItem(BOT_ACCOUNTS_KEY)
  return data ? JSON.parse(data) : []
}

// 兼容函数 - 获取所有账号（Twitter账号）
export function getAllAccounts(): TwitterAccount[] {
  return getTwitterAccounts();
}

// 兼容函数 - 根据ID获取账号
export function getAccountById(id: string): TwitterAccount | undefined {
  const accounts = getTwitterAccounts();
  return accounts.find(acc => acc.id === id);
}

export function saveBotAccounts(accounts: BotAccount[]): void {
  localStorage.setItem(BOT_ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function addBotAccount(account: BotAccount): void {
  const accounts = getBotAccounts()
  accounts.push(account)
  saveBotAccounts(accounts)
}

export function updateBotAccount(id: string, updates: Partial<BotAccount>): void {
  const accounts = getBotAccounts()
  const index = accounts.findIndex(acc => acc.id === id)
  if (index !== -1) {
    accounts[index] = { ...accounts[index], ...updates }
    saveBotAccounts(accounts)
  }
}

export function deleteBotAccount(id: string): void {
  const accounts = getBotAccounts().filter(acc => acc.id !== id)
  saveBotAccounts(accounts)
}

// 获取下一个可用的ID
export function getNextTwitterAccountId(): string {
  const accounts = getTwitterAccounts()
  const baseId = 1023456789012345678
  
  // 提取现有ID并转换为数字
  const ids = accounts.map(acc => {
    const numId = parseInt(acc.id)
    return !isNaN(numId) ? numId : 0
  }).filter(id => id >= baseId)
  
  // 如果有符合格式的ID，获取最大值并加1
  if (ids.length > 0) {
    return (Math.max(...ids) + 1).toString()
  }
  
  // 如果没有符合格式的ID，返回基础ID
  return baseId.toString()
}

export function getNextBotAccountId(): string {
  const accounts = getBotAccounts()
  
  // 获取当前日期，格式为YYYYMM
  const now = new Date()
  const yearMonth = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`
  
  // 过滤出当前年月的机器人ID
  const currentMonthBots = accounts.filter(acc => acc.id.startsWith(`bot-${yearMonth}-`))
  
  // 提取序号并找出最大的序号
  let maxSequence = 0
  for (const bot of currentMonthBots) {
    const match = bot.id.match(/-([0-9]+)$/)
    if (match) {
      const sequence = parseInt(match[1])
      if (sequence > maxSequence) {
        maxSequence = sequence
      }
    }
  }
  
  // 生成新的序号（最大值+1，用3位数字表示）
  const newSequence = String(maxSequence + 1).padStart(3, '0')
  
  return `bot-${yearMonth}-${newSequence}`
}