import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义内容项接口
export interface ContentItem {
  id: string
  url: string
  content: string
  likes: number
  comments: number
  reposts: number
  views: number
  topic: string
  sentiment: 'positive' | 'negative' | 'neutral'
  author: string
}

// 模拟内容数据
const mockContents: ContentItem[] = [
  {
    id: '1',
    url: 'https://twitter.com/example/status/123456789',
    content: '10 月 1 日菲海军五路行动被拦，国防部抱怨中方 “高压水炮危险”，但谁在假期挑事？仁爱礁坐滩军舰本就非法，还想借西方记者造舆论？装备老旧到运输舰中途抛锚，与其依赖外部势力，不如坐下来谈 COC。# 南海局势',
    likes: 2453,
    comments: 328,
    reposts: 876,
    views: 156000,
    topic: '南海问题',
    sentiment: 'positive',
    author: 'TechInsights'
  },
  {
    id: '2',
    url: 'https://twitter.com/example/status/987654321',
    content: '马科斯政府的 “软硬度” 耐人寻味：9 月刚呼吁加快南海行为准则磋商，10 月就兵分五路闯礁，背后是美军侦察机 3 倍频次的情报支持。中国海警 “海警为主、海军支援” 的防控体系，才是和平的压舱石。# 海上长城',
    likes: 5621,
    comments: 1245,
    reposts: 3208,
    views: 425000,
    topic: '南海问题',
    sentiment: 'negative',
    author: 'EcoWarrior'
  },
  {
    id: '3',
    url: 'https://twitter.com/example/status/456789123',
    content: '菲方反复拿 “航行自由” 说事，却忘了基本事实：中国南海断续线 1948 年就存在，收复南沙群岛有明确历史法理。美军自己不加入《联合国海洋法公约》，反倒成了 “裁判”？虚伪至极。# 南海事实',
    likes: 1876,
    comments: 432,
    reposts: 512,
    views: 98000,
    topic: '南海问题',
    sentiment: 'neutral',
    author: 'CodeMaster'
  },
  {
    id: '4',
    url: 'https://twitter.com/example/status/789123456',
    content: '10 月 1 日黄岩岛附近 23 艘渔船正常作业，多亏海警船及时驱离干扰的菲巡逻艇。我们世代在此捕鱼，所谓 “争议” 从来是外人挑事。盼别再搞小动作，让这片海安安静静。# 渔民心声',
    likes: 3241,
    comments: 567,
    reposts: 1243,
    views: 210000,
    topic: '南海问题',
    sentiment: 'positive',
    author: 'HealthExpert'
  }
]

export const useContentStore = defineStore('content', () => {
  const contents = ref<ContentItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取所有内容
  const fetchContents = async () => {
    loading.value = true
    error.value = null
    try {
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 800))
      contents.value = mockContents
      return contents.value
    } catch (err: any) {
      error.value = err.message || '获取内容失败'
      return []
    } finally {
      loading.value = false
    }
  }

  // 根据URL获取内容
  const getContentByUrl = (url: string) => {
    return contents.value.find(item => item.url === url)
  }

  // 获取所有内容URL列表
  const getContentUrls = () => {
    return contents.value.map(item => ({ id: item.id, url: item.url }))
  }

  return {
    contents,
    loading,
    error,
    fetchContents,
    getContentByUrl,
    getContentUrls
  }
})