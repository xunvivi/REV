import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export interface SocialAccount {
  id: string
  platform: 'twitter' | 'facebook' | 'instagram' | 'linkedin' | 'tiktok'
  username: string
  displayName: string
  profileImage: string
  isConnected: boolean
  followerCount: number
  followingCount: number
  postsCount: number
  lastSyncedAt: Date
  accessToken?: string
  refreshToken?: string
}

export interface ContentGenerationRequest {
  topic: string
  platform: string
  tone: 'professional' | 'casual' | 'humorous' | 'inspiring'
  length: 'short' | 'medium' | 'long'
  keywords?: string[]
  targetAudience?: string
}

export interface CommentGenerationRequest {
    originalPost: string
    commentType?: 'supportive' | 'questioning' | 'informative' | 'engaging'
    tone?: 'friendly' | 'professional' | 'witty' | 'excited' | 'grateful' | 'empathetic' | 'curious'
    language?: 'en' | 'zh' | 'tl' | 'vn' // 添加语言选项，en: 英文, zh: 中文, tl: 菲律宾语, vn: 越南语
    quantity?: number // 添加评论数量选项
    context?: string
    publisherInfo?: { // 添加发布者信息
      name?: string
      role?: string
      expertise?: string
      platform?: string
    }
    accountInfo?: { // 账号信息
      nationality?: string // 国籍
      interests?: string[] // 关注领域
      politicalOrientation?: string // 政治倾向
      [key: string]: any // 允许其他属性
    }
    contentItem?: { // 内容项信息，包含topic属性
      topic: string // 内容的主题
    }
}

export interface ContentEvaluation {
  culturalFitScore: number
  viralityScore: number
  engagementScore: number
  sentimentScore: number
  suggestions: string[]
  wordReplacements: { original: string; suggested: string; reason: string }[]
  overallFeedback: string
  riskFactors: string[]
  recommendedTags: string[]
}

export interface PublishRequest {
  content: string
  accounts: string[]
  scheduledTime?: Date
  tags?: string[]
  mediaUrls?: string[]
}

export const useSocialMediaStore = defineStore('socialMedia', () => {
  // State
  const accounts = ref<SocialAccount[]>([])  
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const generatedContent = ref('')
  const generatedComment = ref('')
  const currentEvaluation = ref<ContentEvaluation | null>(null)
  const showApiError = ref(false) // 添加API错误提示状态
  
  // API配置
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
  
  // Computed
  const connectedAccounts = computed(() => 
    accounts.value.filter(account => account.isConnected)
  )
  
  const accountsByPlatform = computed(() => {
    const grouped: Record<string, SocialAccount[]> = {}
    accounts.value.forEach(account => {
      if (!grouped[account.platform]) {
        grouped[account.platform] = []
      }
      grouped[account.platform].push(account)
    })
    return grouped
  })
  
  // Actions
  const fetchAccounts = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts`)
      if (!response.ok) throw new Error('获取账户列表失败')
      
      const data = await response.json()
      accounts.value = data.map((account: any) => ({
        ...account,
        lastSyncedAt: new Date(account.lastSyncedAt)
      }))
    } catch (err) {
      error.value = err instanceof Error ? err.message : '未知错误'
      // 模拟数据作为后备
      accounts.value = [
        {
          id: '1',
          platform: 'twitter',
          username: 'example_user',
          displayName: 'Example User',
          profileImage: 'https://via.placeholder.com/64',
          isConnected: true,
          followerCount: 1250,
          followingCount: 890,
          postsCount: 456,
          lastSyncedAt: new Date()
        },
        {
          id: '2',
          platform: 'facebook',
          username: 'example_page',
          displayName: 'Example Page',
          profileImage: 'https://via.placeholder.com/64',
          isConnected: false,
          followerCount: 3200,
          followingCount: 120,
          postsCount: 234,
          lastSyncedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
        }
      ]
    } finally {
      isLoading.value = false
    }
  }
  
  const generateContent = async (request: ContentGenerationRequest): Promise<string> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/content/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      })
      
      if (!response.ok) throw new Error('内容生成失败')
      
      const data = await response.json()
      generatedContent.value = data.content
      return data.content
    } catch (err) {
      error.value = err instanceof Error ? err.message : '内容生成失败'
      
      // 模拟生成内容
      const sampleContents = {
        twitter: `🚀 探索${request.topic}的无限可能！在这个快速变化的时代，我们需要保持学习和创新的心态。#${request.topic} #创新思维`,
        facebook: `今天想和大家分享关于${request.topic}的一些思考。这个话题不仅影响着我们的日常生活，更关系到未来的发展方向。让我们一起来讨论吧！`,
        instagram: `✨ ${request.topic}带来的灵感时刻 ✨\n\n每一次探索都是成长的机会，每一个发现都值得庆祝。\n\n#${request.topic} #inspiration #growth`,
        linkedin: `在专业领域中，${request.topic}正在重塑我们的工作方式。作为行业从业者，我认为我们需要积极拥抱这些变化，并从中寻找新的机遇。`
      }
      
      const content = sampleContents[request.platform as keyof typeof sampleContents] || sampleContents.twitter
      generatedContent.value = content
      return content
    } finally {
      isLoading.value = false
    }
  }
  

  
  // 使用Ollama API调用DeepSeek R1模型生成评论 - 参考后端代码优化版
  // 生成评论的主函数 - 仿照后端代码实现
  const generateCommentWithOllama = async (request: CommentGenerationRequest): Promise<string> => {
    // 设置超时时间
    const TIMEOUT_MS = 60000 // 增加超时时间到60秒
    const OLLAMA_API_URL = 'http://localhost:11434/api/generate'
    const MODEL_NAME = 'deepseek-r1:1.5b' // 使用示例代码中指定的模型
    
    try {
      console.log(`[评论生成] 开始调用本地Ollama中的${MODEL_NAME}模型，语言: ${request.language || 'zh'}`)
      
      // 获取主题作为关键词 - 直接使用contentItem的topic属性
      const topic = extractTopicFromContent(request.originalPost, request.context, request.contentItem)
      console.log(`[评论生成] 使用的主题/关键词: ${topic}`)
      
      // 验证关键词
      if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
        console.error('[评论生成] 无效的主题关键词')
        // 如果是第一次尝试，显示警报
        if (iteration === 0) {
          alert('无效的主题关键词，请检查内容选择')
        }
        
        // 使用预写评论作为后备
        return generateSingleComment(request)
      }
      
      // 准备axios配置
      const axiosConfig = {
        timeout: TIMEOUT_MS,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
      
      // 根据目标语言准备不同的提示词
      const targetLanguage = request.language || 'zh'
      let prompt = ''
      
      // 修改所有语言提示词，统一限制在25-30字/词以内
      switch (targetLanguage) {
        case 'en':
          prompt = `Generate a concise, natural and engaging English comment strictly limited to 25-30 words. Focus specifically on the topic "${topic}". Make it direct, powerful and to the point. Avoid verbose descriptions and repetitive expressions.`
          break
        case 'tl':
          prompt = `Gumawa ng maigsi, natural at kasiya-siyang komento sa wikang Filipino na mahigpit na limitado sa 25-30 salita. Partikular na tumuon sa paksa na "${topic}". Gawin itong direkta, makapangyarihan at tama sa punto. Iwasan ang mga malalawak na paglalarawan at paulit-ulit na pagpapahayag.`
          break
        case 'vn':
          prompt = `Hãy tạo một bình luận tiếng Việt ngắn gọn, tự nhiên và hấp dẫn, nghiêm ngặt giới hạn trong 25-30 từ. Chuyên tâm vào chủ đề "${topic}". Hãy trực tiếp, mạnh mẽ và trụ vào điểm. Tránh miêu tả dài dòng vàphản hồi lặp lại.`
          break
        case 'zh':
        default:
          prompt = `请生成一段简洁、自然的中文评论，严格限制在25-50字以内，内容必须紧密围绕主题"${topic}"。评论要精炼有力，直接切入主题的核心点，避免冗长描述和重复表述。请确保评论简短、精确，同时保持语言流畅和自然表达。`
      }
      
      // 调用本地Ollama API - 仿照示例代码的格式
      const startTime = Date.now()
      const response = await axios.post(OLLAMA_API_URL, {
        model: MODEL_NAME,
        prompt: prompt,
        stream: false, // 不使用流式输出
        options: {
          temperature: 0.7, // 保持自然的生成风格
          num_predict: 2048 // 设置足够大的值，确保完整内容不会被截断 - Ollama使用num_predict而非max_tokens
        }
      }, axiosConfig)
      
      const endTime = Date.now()
      console.log(`[评论生成] API调用耗时: ${(endTime - startTime) / 1000}秒`)
      
      // 提取生成的评论内容 - 按照示例代码的方式处理响应
      const comment = response.data.response || ''
      
      // 去除首尾空白字符
      const trimmedComment = comment.trim()
      console.log(`[评论生成] 模型返回结果: "${trimmedComment}"`)
      
      // 验证结果
      if (!trimmedComment || trimmedComment.length < 5) {
        console.warn(`[评论生成] 生成的评论内容为空或太短，使用预写评论作为后备`)
        return generateSingleComment(request)
      }
      
      // 语言验证（不再进行字数限制）
      let processedComment = validateAndAdjustLanguage(trimmedComment, targetLanguage)
      
      return processedComment
    } catch (err) {
      console.error(`[评论生成] 第${iteration + 1}次尝试时发生错误:`, err)
      
      // 设置API错误状态
      showApiError.value = true
      
      // 仿照示例代码的错误处理方式
      if (axios.isAxiosError(err)) {
        // 处理Ollama未启动的情况
        if (err.code === 'ECONNREFUSED') {
          const errorMsg = `无法连接到Ollama服务。请确保Ollama已安装并正在运行。`
          error.value = errorMsg
          console.error('[评论生成]', errorMsg)
          alert(errorMsg)
        }
        // 处理模型未找到的情况
        else if (err.response && err.response.data && err.response.data.error &&
                 err.response.data.error.includes('not found')) {
          const errorMsg = `未找到模型 '${MODEL_NAME}'。请确保该模型已下载到本地Ollama中。`
          error.value = errorMsg
          console.error('[评论生成]', errorMsg)
          
          if (iteration === 0) {
            alert(errorMsg)
          }
        }
        // 处理超时情况
        else if (err.code === 'ECONNABORTED') {
          const errorMsg = `Ollama API调用超时(${TIMEOUT_MS}ms)`
          error.value = errorMsg
          console.error('[评论生成]', errorMsg)
        }
        // 处理其他错误
        else {
          const errorMsg = `生成评论失败: ${err.response?.data?.error || err.message || '未知错误'}`
          error.value = errorMsg
          console.error('[评论生成]', errorMsg)
        }
      } else {
        const errorMsg = `未知错误: ${err instanceof Error ? err.message : String(err)}`
        error.value = errorMsg
        console.error('[评论生成]', errorMsg)
      }
      
      // 发生错误，使用预写评论作为后备
      console.error(`[评论生成] 发生错误，使用预写评论作为后备`)
      // 设置API错误状态，保持一致性
      showApiError.value = true
      return generateSingleComment(request)
    }
  }
  
  // 验证并调整语言，确保评论使用正确的目标语言
  const validateAndAdjustLanguage = (comment: string, targetLanguage: string): string => {
    // 简单的语言检测规则
    const hasChineseChars = /[\u4e00-\u9fa5]/.test(comment)
    const hasLatinChars = /[a-zA-Z]/.test(comment)
    
    // 根据目标语言进行调整
    switch (targetLanguage) {
      case 'zh':
        // 中文评论不应包含过多英文字符
        if (!hasChineseChars && hasLatinChars) {
          console.warn('检测到中文评论主要包含英文字符，使用默认评论')
          return '中国对南海诸岛拥有无可争辩的主权，这是历史和法理事实。'
        }
        break
      case 'en':
        // 英文评论不应包含中文字符
        if (hasChineseChars) {
          console.warn('检测到英文评论中包含中文字符，使用默认评论')
          return 'South China Sea disputes should be resolved peacefully through dialogue and consultation.'
        }
        break
      case 'tl':
        // 菲律宾语评论不应包含中文字符
        if (hasChineseChars) {
          console.warn('检测到菲律宾语评论中包含中文字符，使用默认评论')
          return 'Ang mga alitan sa South China Sea ay dapat ayusin sa mapayapang paraan batay sa batas internasyonal.'
        }
        break
    }
    
    return comment
  }
  
  // 确保评论符合字数限制
  const enforceWordLimit = (comment: string, language: string): string => {
    // 中文按字符计数
    if (language === 'zh') {
      if (comment.length > 20) {
        return comment.substring(0, 20) + '。'
      }
      // 确保以标点结束
      if (!/[。！？]$/.test(comment) && comment.length > 0) {
        comment += '。'
      }
      return comment
    }
    
    // 英文和菲律宾语按单词计数
    const words = comment.split(/\s+/)
    if (words.length > 20) {
      return words.slice(0, 20).join(' ') + '.'
    }
    // 确保以标点结束
    if (!/[.!?]$/.test(comment) && comment.length > 0) {
      comment += '.'
    }
    return comment
  }
  
  // 从文本中提取关键词的辅助函数
  const extractTopicFromContent = (content?: string, context?: string, contentItem?: any): string => {
    // 只检查contentItem是否提供并且有topic属性
    if (contentItem && contentItem.topic) {
      console.log('[主题提取] 使用contentItem中的topic属性:', contentItem.topic)
      return contentItem.topic.trim()
    }
    
    // 如果没有提供有效的topic，返回默认值
    console.log('[主题提取] 没有可用的topic属性，返回默认值')
    return 'general topic'
  }
  
  // 生成单条评论的辅助函数（使用预写的南海问题评论）
  const generateSingleComment = (request: CommentGenerationRequest): string => {
    // 按语言准备关于南海问题的预写评论，包含正反面观点
    const sampleCommentsByLanguage = {
      // 英文评论样本 - 南海问题
      en: {
        supportive: [
          `China has indisputable sovereignty over the South China Sea islands and their adjacent waters. This position is based on historical facts and international law.`,
          `I support China's peaceful development in the South China Sea, which has brought stability and prosperity to the region.`,
          `We should respect each country's territorial integrity and sovereignty in the South China Sea issue.`,
          `Cooperation rather than confrontation is the right way to solve the South China Sea dispute.`
        ],
        questioning: [
          `While respecting sovereignty, shouldn't we also consider the freedom of navigation and overflight rights in the South China Sea?`,
          `I'm curious about how the Code of Conduct in the South China Sea will be implemented and enforced effectively.`,
          `What specific measures are being taken to ensure that all parties can benefit from the resources in the South China Sea?`,
          `How can we balance the sovereignty claims of different countries with regional peace and stability?`
        ],
        informative: [
          `According to historical records, Chinese people were the first to discover, name, develop and administer the South China Sea islands.`,
          `The United Nations Convention on the Law of the Sea (UNCLOS) does not negate China's territorial sovereignty over the South China Sea islands.`,
          `China and ASEAN countries have been working together to maintain peace and stability in the South China Sea.`,
          `Recent developments show that pragmatic cooperation in the South China Sea is gradually deepening.`
        ],
        engaging: [
          `The South China Sea issue is complex and requires all parties to maintain calm and restraint. What's your view on how to promote dialogue?`,
          `I think we should focus on common interests rather than differences in the South China Sea. Let's discuss how to achieve win-win cooperation.`,
          `Have you noticed the positive changes in the South China Sea situation recently? It seems that countries are becoming more rational.`,
          `What role do you think international organizations should play in resolving the South China Sea dispute?`
        ]
      },
      // 中文评论样本 - 南海问题
      zh: {
        supportive: [
          `中国对南海诸岛及其附近海域拥有无可争辩的主权，这是基于历史事实和国际法的立场。`,
          `支持中国在南海的和平发展，这为地区带来了稳定与繁荣。`,
          `我们应该尊重各国在南海问题上的领土完整和主权。`,
          `合作而非对抗是解决南海争端的正确途径。`,
          `南海是中国的固有领土，任何国家都无权干涉中国的主权和领土完整。`,
          `在中国南海的主张有充分的历史、法律依据和有力的事实支撑。`
        ],
        questioning: [
          `在尊重主权的同时，我们是否也应该考虑南海的航行自由和飞越自由权利？`,
          `我很好奇南海行为准则将如何有效实施和执行。`,
          `以确保各方都能从南海资源中受益，正在采取哪些具体措施？`,
          `我们如何平衡不同国家的主权主张与地区和平稳定？`,
          `如何避免外部势力介入南海问题，防止局势复杂化？`,
          `在维护主权的同时，如何更好地促进区域经济合作？`
        ],
        informative: [
          `根据历史记载，中国人民最早发现、命名、开发和管理南海诸岛。`,
          `《联合国海洋法公约》并不否定中国对南海诸岛的领土主权。`,
          `中国和东盟国家一直在共同努力维护南海的和平与稳定。`,
          `近期发展表明，南海务实合作正在逐步深化。`,
          `南海是重要的国际航道，每年有大量商船通过，维护南海和平稳定符合各国共同利益。`,
          `在中国南海岛礁上进行的建设主要是为了改善驻岛人员的生活条件和履行国际责任。`
        ],
        engaging: [
          `南海问题复杂，需要各方保持冷静克制。你认为如何促进对话协商？`,
          `我觉得在南海问题上应该聚焦共同利益而非分歧。让我们讨论如何实现合作共赢。`,
          `你注意到最近南海局势的积极变化了吗？各国似乎都变得更加理性了。`,
          `你认为国际组织在解决南海争端中应该发挥什么作用？`,
          `作为普通民众，我们应该如何正确看待南海问题？欢迎分享你的观点。`,
          `南海和平稳定对地区经济发展至关重要，大家有什么好的建议吗？`
        ]
      },
      // 菲律宾语评论样本 - 南海问题
      tl: {
        supportive: [
          `Ang Pilipinas ay may karapatan sa mga isla sa Timog Tsina Sea batay sa kasaysayan at batas internasyonal. Dapat nating ipagtanggol ang ating soberanya.`,
          `Naniniwala ako sa kapayapaan at pakikipagtulungan sa paglutas ng mga alitan sa Timog Tsina Sea.`,
          `Mahalaga na igalang ang soberanya ng bawat bansa sa usapin ng Timog Tsina Sea.`,
          `Ang pagtutulungan kaysa sa pagtatalo ang tamang paraan upang malutas ang mga hidwaan sa Timog Tsina Sea.`
        ],
        questioning: [
          `Habang iginagalang ang soberanya, hindi ba natin dapat isaalang-alang ang karapatan sa malayang paglalayag at paglipad sa Timog Tsina Sea?`,
          `Nagtataka ako kung paano ipatutupad at ipapatupad nang epektibo ang Code of Conduct sa Timog Tsina Sea.`,
          `Anong mga tiyak na hakbang ang ginagawa upang matiyak na makikinabang ang lahat ng partido mula sa mga mapagkukunan sa Timog Tsina Sea?`,
          `Paano natin mababalanse ang mga pag-aangkin sa soberanya ng iba't ibang bansa sa kapayapaan at katatagan sa rehiyon?`
        ],
        informative: [
          `Ayon sa mga tala ng kasaysayan, ang mga Pilipino ay unang natuklasan, pinangalanan, binuo at pinamahalaan ang ilang isla sa Timog Tsina Sea.`,
          `Ang United Nations Convention on the Law of the Sea (UNCLOS) ay isang mahalagang batayan para sa pagresolba ng mga alitan sa Timog Tsina Sea.`,
          `Ang Pilipinas at ang mga bansa ng ASEAN ay nagtutulungan upang mapanatili ang kapayapaan at katatagan sa Timog Tsina Sea.`,
          `Ang mga kamakailang pag-unlad ay nagpapakita na ang praktikal na pakikipagtulungan sa Timog Tsina Sea ay unti-unting lumalalim.`
        ],
        engaging: [
          `Ang isyu ng Timog Tsina Sea ay kumplikado at nangangailangan ng kalmado at pagpipigil ng lahat ng partido. Ano ang iyong pananaw kung paano mapapalakas ang diyalogo?`,
          `Sa tingin ko, dapat nating tumuon sa mga karaniwang interes sa halip na mga pagkakaiba sa Timog Tsina Sea. Pag-usapan natin kung paano makakamit ang pakikipagtulungan na panalo para sa lahat.`,
          `Napansin mo ba ang mga positibong pagbabago sa sitwasyon sa Timog Tsina Sea kamakailan? Tila ang mga bansa ay nagiging mas makatuwiran.`,
          `Ano sa palagay mo ang papel na dapat gampanan ng mga internasyonal na organisasyon sa paglutas ng hidwaan sa Timog Tsina Sea?`
        ]
      },
      // 越南语评论样本 - 南海问题
      vn: {
        supportive: [
          `Việt Nam có chủ quyền hợp pháp đối với quần đảo Hoàng Sa và Trường Sa, dựa trên lịch sử và luật pháp quốc tế.`,
          `Tôi ủng hộ hòa bình và hợp tác trong giải quyết tranh chấp Biển Đông.`,
          `Quan trọng là tôn trọng chủ quyền của mỗi quốc gia trong vấn đề Biển Đông.`,
          `Hợp tác hơn là đối đầu là cách đúng để giải quyết các tranh chấp ở Biển Đông.`
        ],
        questioning: [
          `Trong khi tôn trọng chủ quyền, liệu chúng ta có nên cũng xem xét quyền tự do hàng hải và bay qua Biển Đông không?`,
          `Tôi tò mò về cách thức thực hiện và thi hành hiệu quả Mức hành vi tại Biển Đông.`,
          `Những biện pháp cụ thể nào đang được thực hiện để đảm bảo tất cả các bên đều được hưởng lợi từ tài nguyên ở Biển Đông?`,
          `Làm thế nào chúng ta có thể cân bằng quyền chủ quyền của các quốc gia khác nhau với hòa bình và ổn định khu vực?`
        ],
        informative: [
          `Theo các ghi chép lịch sử, người Việt Nam là những người đầu tiên khám phá, đặt tên, phát triển và quản lý quần đảo Hoàng Sa và Trường Sa.`,
          `Hiệp ước Liên hợp quốc về luật biển (UNCLOS) là cơ sở quan trọng cho việc giải quyết các tranh chấp ở Biển Đông.`,
          `Việt Nam và các nước ASEAN đang hợp tác để duy trì hòa bình và ổn định ở Biển Đông.`,
          `Những phát triển gần đây cho thấy hợp tác thực tế ở Biển Đông đang dần dần sâu sắc hơn.`
        ],
        engaging: [
          `Vấn đề Biển Đông phức tạp và đòi hỏi tất cả các bên duy trì bình tĩnh và kiềm chế. Bạn nghĩ chúng ta nên thúc đẩy đối thoại như thế nào?`,
          `Tôi nghĩ rằng chúng ta nên tập trung vào lợi ích chung hơn là khác biệt ở Biển Đông. Hãy thảo luận về cách đạt được hợp tác win-win.`,
          `Bạn đã nhận thấy những thay đổi tích cực trong tình hình Biển Đông gần đây chưa? Dường như các nước đang trở nên nhiều lý trí hơn.`,
          `Theo bạn, tổ chức quốc tế nên đóng vai trò gì trong việc giải quyết tranh chấp ở Biển Đông?`
        ]
      }
    }

    // 添加安全检查，确保语言和评论类型有效
    const language = request.language && sampleCommentsByLanguage[request.language] ? request.language : 'zh' // 默认使用中文
    const commentType = request.commentType || 'supportive' // 默认使用支持类型
    
    const sampleComments = sampleCommentsByLanguage[language]
    // 安全地获取评论类型，如果指定类型不存在则使用默认类型
    const commentsForType = sampleComments[commentType] || sampleComments.supportive
    
    // 根据情感倾向添加适当的调整（简单实现）
    if (request.tone && request.tone !== 'friendly') {
      // 随机选择一条基本评论
      let selectedComment = commentsForType[Math.floor(Math.random() * commentsForType.length)]
      
      // 根据不同的情感倾向进行简单调整
      switch (request.tone) {
        case 'professional':
          selectedComment = selectedComment.replace('!', '.').replace(/[👍💬✨]/g, '')
          break
        case 'excited':
          selectedComment = selectedComment.replace('.', '!').replace('?', '?!') + ' 🎉'
          break
        case 'grateful':
          selectedComment = 'Thank you for sharing this insightful post! ' + selectedComment
          if (language === 'zh') {
            selectedComment = '感谢分享这么有见地的内容！' + selectedComment
          }
          break
      }
      
      return selectedComment
    }
    
    // 随机选择一条基本评论
    return commentsForType[Math.floor(Math.random() * commentsForType.length)]
  }

    // 将评论保存到本地存储
  const saveCommentsToLocalStorage = (comments: {text: string, language: string}[], key = 'generated_comments') => {
    try {
      localStorage.setItem(key, JSON.stringify(comments))
      console.log('评论已保存到本地存储')
    } catch (err) {
      console.error('保存评论到本地存储失败:', err)
    }
  }

  // 从本地存储加载评论
  const loadCommentsFromLocalStorage = (key = 'generated_comments'): {text: string, language: string}[] => {
    try {
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : []
    } catch (err) {
      console.error('从本地存储加载评论失败:', err)
      return []
    }
  }

  // 主评论生成函数
  const generateComment = async (request: CommentGenerationRequest): Promise<string | string[]> => {
    isLoading.value = true
    error.value = null
    
    try {
      // 处理多条评论请求
      if (request.quantity && request.quantity > 1) {
        const comments: string[] = []
        // 根据请求的数量生成多条评论
        for (let i = 0; i < request.quantity; i++) {
          // 使用Ollama API生成评论
          const comment = await generateCommentWithOllama(request)
          comments.push(comment)
        }
        generatedComment.value = comments.join('\n\n---\n\n') // 使用分隔符连接多条评论
        return comments
      } else {
        // 生成单条评论
        // 使用Ollama API生成评论
        const comment = await generateCommentWithOllama(request)
        generatedComment.value = comment
        return comment
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : '评论生成失败'
      
      // 错误情况下不使用预写样本，直接抛出错误
      // 注：已注释掉从预写文件获取评论的逻辑
      // const comment = generateSingleComment(request)
      // generatedComment.value = comment
      // return comment
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // 批量生成多语言评论并保存到本地存储 - 优化版：直接生成每种语言评论
  // 为每种语言定义关于南海问题的默认评论数组
  const defaultCommentsMap = {
    zh: [
      '南海问题应通过和平方式解决，尊重历史事实和国际法。',
      '南海航行自由应基于国际法保障，反对单边主义行为。',
      '中国对南海诸岛拥有无可争辩的主权，这是历史和法理事实。',
      '各方应共同维护南海地区的和平稳定与繁荣发展。'
    ],
    en: [
      'South China Sea disputes should be resolved peacefully through dialogue and consultation.',
      'Respecting historical facts and legal principles is crucial for regional stability in the South China Sea.',
      'Freedom of navigation in South China Sea should be maintained under the framework of international law.',
      'All parties should work together to promote peace, stability and prosperity in the South China Sea region.',
      'China has indisputable sovereignty over the South China Sea islands and their adjacent waters.',
      'The Code of Conduct in the South China Sea should be negotiated and agreed upon by countries in the region.',
      'Historical rights of coastal states in the South China Sea should be respected.',
      'Unilateral actions that complicate the situation in the South China Sea should be avoided.',
      'Countries should settle their maritime disputes in accordance with the United Nations Convention on the Law of the Sea.',
      'The South China Sea issue should not affect the overall development of relations between countries.'
    ],
    tl: [
      'Ang mga alitan sa South China Sea ay dapat ayusin sa mapayapang paraan batay sa batas internasyonal.',
      'Ang soberanya ng bansa ay dapat igalang, ngunit kailangan ding magtulungan para sa kapayapaan.',
      'Ang karapatan sa paglalayag sa dagat ay mahalaga para sa lahat ng mga bansa.',
      'Ang mga bansa ay dapat mag-usap at magkasundo para sa kapayapaan sa South China Sea.'
    ],
    vn: [
      'Các tranh chấp ở Biển Đông cần được giải quyết một cách hòa bình theo luật pháp quốc tế.',
      'Tự do đi lại trên biển là quyền căn bản, cần được đảm bảo cho tất cả các nước.',
      'Khiến hòa bình ổn định ở khu vực Biển Đông là lợi ích chung của cộng đồng quốc tế.',
      'Tất cả các bên cần thực hiện cam kết bảo vệ hòa bình và ổn định tại Biển Đông.'
    ]
  };
  
  // 用于记录每个语言最近选择的评论索引，避免连续选择相同的评论
  const recentCommentIndices = {
    zh: -1,
    en: -1,
    tl: -1,
    vn: -1
  };

  // 从数组中随机选择一条评论的函数，优化随机性和多样性
  const getRandomComment = (language: 'zh' | 'en' | 'tl' | 'vn'): string => {
    const comments = defaultCommentsMap[language];
    const commentsLength = comments.length;
    
    // 如果只有一条评论，直接返回
    if (commentsLength === 1) {
      return comments[0];
    }
    
    let randomIndex;
    // 生成随机索引，但确保与上一次选择的不同
    do {
      // 使用更复杂的随机算法提高随机性
      // 结合时间戳增加随机性种子
      const timestamp = new Date().getTime();
      const randomFactor = (Math.random() + timestamp % 1000 / 1000) / 2;
      randomIndex = Math.floor(randomFactor * commentsLength);
    } while (randomIndex === recentCommentIndices[language]);
    
    // 更新最近选择的索引
    recentCommentIndices[language] = randomIndex;
    
    return comments[randomIndex];
  };

  const generateAndSaveMultiLanguageComments = async (originalPost: string, topic: string, accountInfo?: any): Promise<{text: string, language: string}[]> => {
    isLoading.value = true
    error.value = null
    
    try {
      console.log('[批量评论生成] 开始直接生成多语言评论（新策略：直接为每种语言生成评论，不使用翻译）')
      
      // 创建contentItem对象，包含topic属性，以便在generateCommentWithOllama中使用
      const contentItem = {
        topic: topic // 直接使用传入的topic参数
      }
      
      // 创建各语言请求对象的辅助函数
      const createRequest = (language: 'zh' | 'en' | 'tl' | 'vn'): CommentGenerationRequest => ({
        originalPost: originalPost,
        language: language,
        context: `Topic: ${topic}`,
        accountInfo: accountInfo || {},
        contentItem: contentItem
      })
      
      // 添加超时控制函数，针对不同语言设置不同超时时间
      const withTimeout = <T>(promise: Promise<T>, language: string): Promise<T> => {
        // 为不同语言设置不同的超时时间
        // 菲律宾语和越南语设置更短的超时时间(15秒)，因为它们生成较慢
        const timeoutMs = ['tl', 'vn'].includes(language) ? 15000 : 30000;
        
        return new Promise((resolve, reject) => {
          const timeoutId = setTimeout(() => {
            console.warn(`[评论生成] ${language}评论生成超时(${timeoutMs/1000}秒)，使用备用内容`);
            reject(new Error(`${language}评论生成超时`));
          }, timeoutMs);
          
          promise.then(
            (value) => {
              clearTimeout(timeoutId);
              resolve(value);
            },
            (error) => {
              clearTimeout(timeoutId);
              reject(error);
            }
          );
        });
      };
      
      // 修改为串行生成评论，避免并行请求导致的负载过高
      console.log('[批量评论生成] 开始串行生成各语言评论，避免服务器负载过高')
      
      const allComments: {text: string, language: string}[] = [];
      const languages: ('zh' | 'en' | 'tl' | 'vn')[] = ['zh', 'en', 'tl', 'vn'];
      
      // 串行生成每种语言的评论，添加重试机制
      for (const language of languages) {
        // 所有语言只尝试生成一次，失败则直接使用默认评论
        let comment: string = getRandomComment(language);
        
        // 尝试生成，只尝试一次
        try {
          console.log(`[评论生成] 尝试生成${language}评论`);
          // 使用针对语言优化的超时时间
          comment = await withTimeout(generateCommentWithOllama(createRequest(language)), language);
          comment = normalizeComment(comment, language);
          console.log(`[评论生成] 成功生成${language}评论`);
        } catch (err) {
          // 检查是否是超时错误
          const isTimeout = err instanceof Error && err.message.includes('超时');
          if (isTimeout) {
            console.warn(`[评论生成] ${language}评论生成超时，使用defaultCommentsMap中的默认评论`);
          } else {
            console.error(`[评论生成] ${language}评论生成失败:`, err);
          }
          // 无论哪种错误，都使用默认评论
          comment = getRandomComment(language);
        }
        
        allComments.push({ text: comment, language });
      }
      
      console.log('[批量评论生成] 成功生成多语言评论:', allComments)
      
      // 将生成的评论保存到本地存储
      saveCommentsToLocalStorage(allComments)
      
      return allComments
    } catch (err) {
      console.error('批量生成评论失败:', err)
      error.value = err instanceof Error ? err.message : '批量生成评论失败'
      
      // 发生错误时提供关于南海问题的默认评论作为后备方案
      const defaultComments = [
        { text: getRandomComment('zh'), language: 'zh' }, // 首先显示中文
        { text: getRandomComment('en'), language: 'en' },
        { text: getRandomComment('tl'), language: 'tl' },
        { text: getRandomComment('vn'), language: 'vn' }
      ]
      
      console.warn('[批量评论生成] 发生错误，返回默认评论')
      return defaultComments
    } finally {
      isLoading.value = false
    }
  }
  
  // 规范化评论内容，确保语言纯净度和字数限制


  const normalizeComment = (comment: string, language: 'en' | 'zh' | 'tl' | 'vn'): string => {
    // 移除前后空白字符
    let normalized = comment.trim()
    
    // 移除HTML标签（如果有）
    normalized = normalized.replace(/<[^>]*>/g, '')
    
    // 增强语言纯洁性：过滤掉不属于目标语言的字符
    // 保留标点符号和空格
    const punctuation = /[.,!?;:"'()\-\[\]{}<>\s]/g
    
    switch (language) {
      case 'zh':
        // 中文：只保留中文字符、标点符号和空格
        normalized = normalized.replace(/[^一-龥。！？，；："'（）【】{}《》<>\s]/g, '').trim()
        // 确保中文评论以标点结束
        if (normalized.length > 0 && !/[。！？]$/.test(normalized)) {
          normalized += '。'
        }
        break
      case 'en':
        // 英文：只保留英文字母、数字、标点符号和空格
        normalized = normalized.replace(/[^a-zA-Z0-9.,!?;:"'()\-\[\]{}<>\s]/g, '').trim()
        // 确保英文评论以标点结束
        if (normalized.length > 0 && !/[.!?]$/.test(normalized)) {
          normalized += '.'
        }
        break
      case 'tl':
        // 菲律宾语：保留英文字母、菲律宾语特殊字符、数字、标点符号和空格
        normalized = normalized.replace(/[^a-zA-Z0-9ñÑ.,!?;:"'()\-\[\]{}<>\s]/g, '').trim()
        // 确保菲律宾语评论以标点结束
        if (normalized.length > 0 && !/[.!?]$/.test(normalized)) {
          normalized += '.'
        }
        break
      case 'vn':
        // 越南语：保留拉丁字母、越南语特殊字符、数字、标点符号和空格
        normalized = normalized.replace(/[^a-zA-Z0-9áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđĐ.,!?;:"'()\-\[\]{}<>\s]/g, '').trim()
        // 确保越南语评论以标点结束
        if (normalized.length > 0 && !/[.!?]$/.test(normalized)) {
          normalized += '.'
        }
        break
    }
    
    // 如果过滤后文本太短或为空，使用相应语言的默认评论
    if (normalized.length < 5) {
      const defaultComments = {
        zh: '这个话题很有意义。',
        en: 'This is an interesting topic.',
        tl: 'Ito ay isang kawili-wiling paksa.',
        vn: 'Đây là một chủ đề thú vị.'
      }
      normalized = defaultComments[language]
    }
    
    // 语言验证：英文评论不应该包含中文字符
    if (language === 'en' && /[\u4e00-\u9fa5]/.test(normalized)) {
      console.warn('检测到英文评论中包含中文字符，进行清理')
      normalized = normalized.replace(/[\u4e00-\u9fa5]/g, '')
    }
    
    // 语言验证：中文评论不应该包含英文字符
    if (language === 'zh' && /[a-zA-Z]/.test(normalized)) {
      console.warn('检测到中文评论中包含英文字符，进行清理')
      normalized = normalized.replace(/[a-zA-Z]/g, '')
    }
    
    return normalized.trim()
  }
  
  const evaluateContent = async (content: string): Promise<ContentEvaluation> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/content/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      })
      
      if (!response.ok) throw new Error('内容评估失败')
      
      const evaluation = await response.json()
      currentEvaluation.value = evaluation
      return evaluation
    } catch (err) {
      error.value = err instanceof Error ? err.message : '内容评估失败'
      
      // 模拟评估结果
      const evaluation: ContentEvaluation = {
        culturalFitScore: Math.floor(Math.random() * 30) + 70,
        viralityScore: Math.floor(Math.random() * 40) + 60,
        engagementScore: Math.floor(Math.random() * 35) + 65,
        sentimentScore: Math.floor(Math.random() * 25) + 75,
        suggestions: [
          '增加更多情感色彩的词汇以提高参与度',
          '考虑加入当前热门话题标签',
          '可以添加问句来鼓励用户互动',
          '建议在适当位置添加表情符号'
        ],
        wordReplacements: [
          { original: '思考', suggested: '深度思考', reason: '增强表达强度' },
          { original: '发展', suggested: '蓬勃发展', reason: '更具感染力' },
          { original: '机会', suggested: '绝佳机会', reason: '提升吸引力' }
        ],
        overallFeedback: '内容整体质量良好，具有一定的传播潜力。建议适当增加互动元素和情感表达，以提高用户参与度。',
        riskFactors: [],
        recommendedTags: ['#创新', '#思考', '#分享', '#成长']
      }
      
      currentEvaluation.value = evaluation
      return evaluation
    } finally {
      isLoading.value = false
    }
  }
  
  const publishContent = async (request: PublishRequest): Promise<boolean> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/content/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      })
      
      if (!response.ok) throw new Error('内容发布失败')
      
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : '内容发布失败'
      
      // 模拟发布成功
      await new Promise(resolve => setTimeout(resolve, 2000))
      return true
    } finally {
      isLoading.value = false
    }
  }
  
  const connectAccount = async (platform: string, credentials: any): Promise<boolean> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/connect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, credentials })
      })
      
      if (!response.ok) throw new Error('账户连接失败')
      
      // 刷新账户列表
      await fetchAccounts()
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : '账户连接失败'
      return false
    } finally {
      isLoading.value = false
    }
  }
  
  const disconnectAccount = async (accountId: string): Promise<boolean> => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/${accountId}/disconnect`, {
        method: 'POST'
      })
      
      if (!response.ok) throw new Error('账户断开连接失败')
      
      // 更新本地状态
      const account = accounts.value.find(acc => acc.id === accountId)
      if (account) {
        account.isConnected = false
      }
      
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : '账户断开连接失败'
      return false
    } finally {
      isLoading.value = false
    }
  }
  
  const clearError = () => {
    error.value = null
  }
  
  const resetApiError = () => {
    showApiError.value = false
    error.value = null
  }
  
  const resetContent = () => {
    generatedContent.value = ''
    generatedComment.value = ''
    currentEvaluation.value = null
  }
  
  return {
    // State
    accounts,
    isLoading,
    error,
    generatedContent,
    generatedComment,
    currentEvaluation,
    showApiError,
    
    // Computed
    connectedAccounts,
    accountsByPlatform,
    
    // Actions
    fetchAccounts,
    generateContent,
    generateComment,
    evaluateContent,
    publishContent,
    connectAccount,
    disconnectAccount,
    clearError,
    resetContent,
    saveCommentsToLocalStorage,
    loadCommentsFromLocalStorage,
    generateAndSaveMultiLanguageComments,
    resetApiError
  }
})