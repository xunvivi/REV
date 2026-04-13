import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
import { useContentStore } from './content'
import { tweetExamples } from './twitter_body'

export interface TwitterAccount {
  id: string
  username: string
  profileImage: string
  isActive: boolean
  followerCount: number
  followingCount: number
  tweetCount: number
  lastSyncedAt: string
  focusArea: string[] // 关注方向，如["娱乐", "政治"]等
  country: string // 国籍，如"中国", "美国"等
  politicalOrientation: string // 政治倾向，如"支持美国", "支持中国", "中立", "不支持印度"等
  persona?: string // 账号人设，如"国际事务观察员", "科技创新评论员"等
  tone?: string // 推文风格，如"理性分析", "轻松幽默"等
  bio?: string // 账号简介
  accountType?: 'tracking' | 'normal' // 账号类型：追踪账号或普通账号，默认为normal
}

// 预设主题词
const PRESET_TOPICS = [
  { id: '1', name: '南海问题', keywords: ['南海', '领土争端', '航行自由'] },
  { id: '2', name: '中美贸易', keywords: ['贸易战', '关税', '知识产权'] },
  { id: '3', name: '气候变化', keywords: ['全球变暖', '碳中和', '环保政策'] },
  { id: '4', name: '疫情防控', keywords: ['新冠', '疫苗', '防控措施'] },
  { id: '5', name: '台湾问题', keywords: ['台湾', '海峡两岸', '统一'] }
]

export interface BotAccount {
  id: string
  username: string
  isActive: boolean
}

export interface Tweet {
  id: string
  accountId: string
  content: string
  mediaUrls?: string[]
  scheduledFor?: string
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  createdAt: string
  updatedAt: string
  stats?: {
    likes: number
    retweets: number
    replies: number
    impressions: number
  }
}

export interface AutomationRule {
  id: string
  accountId: string
  type: 'like' | 'retweet' | 'reply'
  criteria: {
    keywords?: string[]
    users?: string[]
    hashtags?: string[]
  }
  action: {
    template?: string
    rate: 'low' | 'medium' | 'high'
    isActive: boolean
  }
  createdAt: string
}

export interface Strategy {
  id: string
  name: string
  botAccountIds: string[]
  targetType: 'account' | 'tweet' | 'comment'
  targetId: string
  actions: Array<{
    type: 'like' | 'retweet' | 'reply'
    count: number
    schedule: string
    replyTemplate?: string
    botIds: string[]
  }>
  isActive: boolean
  status: 'pending' | 'running' | 'completed' | 'failed'
  createdAt: string
  results: {
    likes: number
    retweets: number
    replies: number
    botLoss: number
    timestamp: string
    operationStats: Array<{
      type: 'like' | 'retweet' | 'reply'
      botCount: number
      plannedCount: number
      actualCount: number
      botLoss: number
      botLossRate: number
    }>
    totalBotLossRate: number
  } | null
  showResults?: boolean
}

export const useTwitterStore = defineStore('twitter', () => {
  const accounts = ref<TwitterAccount[]>([])
  const botAccounts = ref<BotAccount[]>([])
  const tweets = ref<Tweet[]>([])
  const automationRules = ref<AutomationRule[]>([])
  const strategies = ref<Strategy[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const activeAccounts = computed(() => accounts.value.filter(account => account.isActive))
  const activeBotAccounts = computed(() => botAccounts.value.filter(account => account.isActive))

  // Mock data for accounts
  const mockAccounts: TwitterAccount[] = [
    // 追踪账号（2个）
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
    tone: 'professional'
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
    tone: 'rational'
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
    tone: 'objective'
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
    tone: 'humorous'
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
    tone: 'humorous'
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
    tone: 'professional'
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
    tone: 'professional'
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
    tone: 'rational'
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
    tone: 'rational'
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
    tone: 'professional'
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
    tone: 'critical'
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
    tone: 'humorous'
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
    tone: 'professional'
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
    tone: 'rational'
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
    tone: 'humorous'
  },
    {
      id: '1',
      username: 'MediaOfficial',
      profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      isActive: true,
      followerCount: 12500,
      followingCount: 450,
      tweetCount: 2340,
      lastSyncedAt: new Date().toISOString(),
      focusArea: ['默认', '通用'],
      country: '默认国家',
      politicalOrientation: '中立',
      persona: 'observer',
      tone: 'objective'
    },
    {
      id: '2',
      username: 'MediaLab',
      profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      isActive: true,
      followerCount: 8720,
      followingCount: 980,
      tweetCount: 1870,
      lastSyncedAt: new Date().toISOString(),
      focusArea: ['默认', '通用'],
      country: '默认国家',
      politicalOrientation: '中立',
      persona: 'observer',
      tone: 'objective'
    },
    {
      id: '3',
      username: 'DigitalResearch',
      profileImage: 'https://randomuser.me/api/portraits/men/67.jpg',
      isActive: false,
      followerCount: 5230,
      followingCount: 342,
      tweetCount: 920,
      lastSyncedAt: new Date().toISOString(),
      focusArea: ['默认', '通用'],
      country: '默认国家',
      politicalOrientation: '中立',
      persona: 'observer',
      tone: 'objective'
    }
  ]

  // Mock data for bot accounts
  const mockBotAccounts: BotAccount[] = [
    {
      id: 'bot1',
      username: 'news_analyst_2024',
      isActive: true
    },
    {
      id: 'bot2',
      username: 'TechIndustryInsider',
      isActive: true
    },
    {
      id: 'bot3',
      username: 'TechInsider_AI',
      isActive: false
    }
  ]

  async function fetchAccounts() {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 800))
      accounts.value = mockAccounts
      return accounts.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch accounts'
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchBotAccounts() {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 800))
      botAccounts.value = mockBotAccounts
      return botAccounts.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch bot accounts'
      return []
    } finally {
      loading.value = false
    }
  }

  async function addAccount(username: string, accessToken: string, accessSecret: string) {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newAccount: TwitterAccount = {
        id: (accounts.value.length + 1).toString(),
        username,
        profileImage: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg`,
        isActive: true,
        followerCount: Math.floor(Math.random() * 10000),
        followingCount: Math.floor(Math.random() * 1000),
        tweetCount: Math.floor(Math.random() * 3000),
        lastSyncedAt: new Date().toISOString(),
        focusArea: ['默认', '通用'],
        country: '默认国家',
        politicalOrientation: '中立',
        accountType: 'normal'
      }
      accounts.value.push(newAccount)
      return newAccount
    } catch (err: any) {
      error.value = err.message || 'Failed to add account'
      return null
    } finally {
      loading.value = false
    }
  }

  // 根据主题词获取推文（使用预存内容）
  async function fetchTweetsByTopic(topic: string = '', isPresetTopic: boolean = false) {
    try {
      loading.value = true
      error.value = null
      
      await new Promise(resolve => setTimeout(resolve, 800)) // 模拟网络延迟
      
      // 只有当用户真正输入了关键词时，才使用ContentItem数据
      if (topic && topic.trim()) {
        // 获取contentStore中的预存内容
        const contentStore = useContentStore()
        if (contentStore.contents.length === 0) {
          await contentStore.fetchContents()
        }
        
        // 处理搜索关键词
        const keywords = topic.toLowerCase().split(/[,，]/).map(k => k.trim()).filter(k => k)
        if (keywords.length === 0) {
          keywords.push('最新')
        }
        
        // 从预存内容中搜索匹配的推文
        const matchedContents = contentStore.contents.filter(content => {
          const contentText = content.content.toLowerCase()
          const contentTopic = content.topic.toLowerCase()
          
          // 检查内容或主题是否包含任一关键词
          return keywords.some(keyword => 
            contentText.includes(keyword) || contentTopic.includes(keyword)
          )
        })
        
        // 如果找到匹配的内容，使用这些内容创建推文
        if (matchedContents.length > 0) {
          tweets.value = matchedContents.map((content, index) => {
            // 随机选择一个账户
            const randomAccount = accounts.value[Math.floor(Math.random() * accounts.value.length)] || accounts.value[0]
            
            return {
              id: `tweet_${content.id}_${Date.now()}_${index}`,
              accountId: randomAccount.id,
              content: content.content,
              status: 'published',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              mediaUrls: [],
              stats: {
                likes: content.likes,
                retweets: content.reposts,
                replies: content.comments,
                impressions: content.views
              }
            }
          })
        } else {
          // 如果没有匹配的内容，使用原有逻辑生成模拟推文
          const generateMockTweets = (searchKeywords: string[]) => {
            // 基础推文模板
            const tweetTemplates = [
              `最新消息：关于${searchKeywords[0]}的重要发展，专家表示...`,
              `${searchKeywords[0]}引发国际关注，多国发表声明...`,
              `研究表明：${searchKeywords.slice(0, 2).join('和')}对全球格局的影响正在扩大...`,
              `网友热议${searchKeywords[0]}，观点分歧明显...`,
              `政府出台新政策应对${searchKeywords[0]}带来的挑战...`
            ]
            
            // 生成模拟推文
            const generatedTweets: Tweet[] = []
            const accountIds = accounts.value.filter(a => a.isActive).map(a => a.id)
            
            // 为每个活跃账号生成几条相关推文
            for (let i = 0; i < Math.min(5, accountIds.length * 2); i++) {
              const template = tweetTemplates[Math.floor(Math.random() * tweetTemplates.length)]
              const accountId = accountIds[Math.floor(Math.random() * accountIds.length)] || accountIds[0]
              
              generatedTweets.push({
                id: `tweet_${Date.now()}_${i}`,
                accountId,
                content: template,
                status: Math.random() > 0.2 ? 'published' : 'scheduled',
                scheduledFor: Math.random() > 0.2 ? undefined : new Date(Date.now() + Math.random() * 86400000 * 7).toISOString(),
                createdAt: new Date(Date.now() - Math.random() * 86400000 * 30).toISOString(),
                updatedAt: new Date().toISOString(),
                mediaUrls: Math.random() > 0.7 ? [`https://picsum.photos/500/300?random=${i}`] : undefined,
                stats: Math.random() > 0.2 ? {
                  likes: Math.floor(Math.random() * 500),
                  retweets: Math.floor(Math.random() * 100),
                  replies: Math.floor(Math.random() * 50),
                  impressions: Math.floor(Math.random() * 5000)
                } : undefined
              })
            }
            
            return generatedTweets
          }
          
          // 调用函数生成模拟推文
          tweets.value = generateMockTweets(keywords)
        }
      } else {
        // 当没有输入关键词时，从tweetExamples中随机选择内容
        const generateMockTweets = () => {
          // 生成模拟推文
          const generatedTweets: Tweet[] = []
          const accountIds = accounts.value.filter(a => a.isActive).map(a => a.id)
          
          // 获取可用的语言列表
          const languages = Object.keys(tweetExamples)
          
          // 为每个活跃账号生成几条相关推文
          for (let i = 0; i < Math.min(5, accountIds.length * 2); i++) {
            // 随机选择一种语言
            const randomLang = languages[Math.floor(Math.random() * languages.length)]
            const langExamples = tweetExamples[randomLang]
            
            // 随机选择一个主题
            const topics = Object.keys(langExamples)
            const randomTopic = topics[Math.floor(Math.random() * topics.length)]
            const topicExamples = langExamples[randomTopic]
            
            // 随机选择一条推文内容
            const content = topicExamples[Math.floor(Math.random() * topicExamples.length)]
            
            const accountId = accountIds[Math.floor(Math.random() * accountIds.length)] || accountIds[0]
            
            generatedTweets.push({
              id: `tweet_${Date.now()}_${i}`,
              accountId,
              content,
              status: Math.random() > 0.2 ? 'published' : 'scheduled',
              scheduledFor: Math.random() > 0.2 ? undefined : new Date(Date.now() + Math.random() * 86400000 * 7).toISOString(),
              createdAt: new Date(Date.now() - Math.random() * 86400000 * 30).toISOString(),
              updatedAt: new Date().toISOString(),
              mediaUrls: Math.random() > 0.7 ? [`https://picsum.photos/500/300?random=${i}`] : undefined,
              stats: Math.random() > 0.2 ? {
                likes: Math.floor(Math.random() * 500),
                retweets: Math.floor(Math.random() * 100),
                replies: Math.floor(Math.random() * 50),
                impressions: Math.floor(Math.random() * 5000)
              } : undefined
            })
          }
          
          return generatedTweets
        }
        
        // 调用函数生成模拟推文
        tweets.value = generateMockTweets()
      }
      
      // tweets已经在条件分支中被正确设置
      return tweets.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch tweets by topic'
      return []
    } finally {
      loading.value = false
    }
  }
  
  // 获取预设主题列表
  function getPresetTopics() {
    return PRESET_TOPICS
  }
  
  // 原始的fetchTweets方法保持不变，但内部调用新的主题搜索方法
  async function fetchTweets() {
    return fetchTweetsByTopic()
  }

  async function fetchAutomationRules() {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 800))
      const mockRules: AutomationRule[] = [
        {
          id: '1',
          accountId: '1',
          type: 'like',
          criteria: {
            keywords: ['media', 'communication', 'journalism'],

            hashtags: ['#MediaStudies', '#Journalism']
          },
          action: {
            rate: 'medium',
            isActive: true
          },
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '2',
          accountId: '1',
          type: 'retweet',
          criteria: {
            users: ['@MediaStudies', '@JournalismDaily'],
            hashtags: ['#MediaInnovation']
          },
          action: {
            rate: 'low',
            isActive: true
          },
          createdAt: new Date(Date.now() - 172800000).toISOString()
        },
        {
          id: '3',
          accountId: '2',
          type: 'reply',
          criteria: {
            keywords: ['research', 'media lab'],

          },
          action: {
            template: 'Thank you for mentioning our research! Feel free to check out more at our website.',
            rate: 'low',
            isActive: false
          },
          createdAt: new Date(Date.now() - 259200000).toISOString()
        }
      ]
      automationRules.value = mockRules
      return automationRules.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch automation rules'
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchStrategies() {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 800))
      strategies.value = []
      return strategies.value
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch strategies'
      return []
    } finally {
      loading.value = false
    }
  }

  async function createTweet(accountId: string, content: string, mediaUrls?: string[], scheduledFor?: string) {
    try {
      loading.value = true
      error.value = null
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newTweet: Tweet = {
        id: (tweets.value.length + 1).toString(),
        accountId,
        content,
        mediaUrls,
        status: scheduledFor ? 'scheduled' : 'published',
        scheduledFor,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        stats: scheduledFor ? undefined : {
          likes: 0,
          retweets: 0,
          replies: 0,
          impressions: 0
        }
      }
      tweets.value.push(newTweet)
      return newTweet
    } catch (err: any) {
      error.value = err.message || 'Failed to create tweet'
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    accounts,
    botAccounts,
    tweets,
    automationRules,
    strategies,
    loading,
    error,
    activeAccounts,
    activeBotAccounts,
    fetchAccounts,
    fetchBotAccounts,
    addAccount,
    fetchTweets,
    fetchTweetsByTopic,
    getPresetTopics,
    fetchAutomationRules,
    fetchStrategies,
    createTweet
  }
})