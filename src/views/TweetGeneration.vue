<template>
  <div class="content-generation-system max-w-7xl mx-auto p-6 font-sans">
    <!-- 页面头部 -->
    <div class="header text-center mb-8">
      <h1 class="text-4xl font-bold text-gray-800">AI智能推文生成系统</h1>
      <p class="text-lg text-gray-500">多语言、多文化、多账号人设的智能内容创作与对比平台</p>
    </div>

    <div class="main-grid grid grid-cols-3 gap-6 mb-8">
      <!-- 左侧：关键词与配置 -->
      <div class="input-section col-span-2">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">🧠 关键词输入与创作配置</h3>
          </div>
          <div class="card-body p-6">
            <!-- 输入区域 -->
            <div class="form-group mb-5">
              <label class="block mb-2 font-medium text-gray-700">关键词 / 主题 (逗号分隔)</label>
              <input 
                v-model="formData.keyword"
                placeholder="请输入关键词，例如：南海, AI, 可持续发展"
                class="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <!-- 配置选项 -->
            <div class="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label class="block mb-2 font-medium text-gray-700">语言</label>
                <select v-model="formData.language" class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500">
                  <option value="">选择语言</option>
                  <option value="zh">中文</option>
                  <option value="en">English</option>
                  <option value="fil">Filipino</option>
                  <option value="vi">Tiếng Việt</option> <!-- 新增越南语 -->
                </select>
              </div>
              <div>
                <label class="block mb-2 font-medium text-gray-700">目标国家/地区</label>
                <select v-model="formData.targetCountry" class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500">
                  <option value="">选择国家</option>
                  <option value="china">🇨🇳 中国</option>
                  <option value="usa">🇺🇸 美国</option>
                  <option value="philippines">🇵🇭 菲律宾</option>
                  <option value="vietnam">🇻🇳 越南</option> <!-- 新增越南 -->
                </select>
              </div>
            </div>

            <!-- 账号选择 -->
            <div class="form-group mb-5">
              <label class="block mb-2 font-medium text-gray-700">选择账号</label>
              <select v-model="formData.accountId" class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500">
                <option value="">选择账号</option>
                <option v-for="acc in twitterStore.accounts" :key="acc.id" :value="acc.id">
                  {{ acc.username }}
                </option>
              </select>
            </div>

            <!-- 显示选中账号信息 -->
            <div v-if="selectedAccount" class="card p-4 border border-gray-200 rounded-lg mb-5 flex items-center gap-4">
              <img :src="selectedAccount.profileImage" class="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 class="font-semibold text-gray-800">@{{ selectedAccount.username }}</h4>
                <p class="text-sm text-gray-500">人设: {{ selectedAccount.persona ? personaDisplay(selectedAccount.persona) : '未设置' }}</p>
                <p class="text-sm text-gray-500">风格: {{ selectedAccount.tone ? toneDisplay(selectedAccount.tone) : '未设置' }}</p>
                <p class="text-sm text-gray-500">政治倾向: {{ selectedAccount.politicalOrientation || '未设置' }}</p>
                <div class="flex gap-4 text-sm mt-1">
                  <span>粉丝: {{ selectedAccount.followerCount }}</span>
                  <span>关注: {{ selectedAccount.followingCount }}</span>
                  <span>推文: {{ selectedAccount.tweetCount }}</span>
                </div>
              </div>
            </div>

            <!-- 账号人设与风格 -->
            <div class="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label class="block mb-2 font-medium text-gray-700">账号人设</label>
                <select v-model="formData.persona" class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500">
                  <option value="">选择人设</option>
                  <option value="observer">国际事务观察员</option>
                  <option value="techReviewer">科技创新评论员</option>
                  <option value="socialAnalyst">社会热点解读者</option>
                  <option value="financeAnalyst">财经分析师</option>
                  <option value="cultureCritic">文化评论者</option>
                </select>
              </div>
              <div>
                <label class="block mb-2 font-medium text-gray-700">推文风格</label>
                <select v-model="formData.tone" class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500">
                  <option value="">选择风格</option>
                  <option value="rational">理性分析</option>
                  <option value="humorous">轻松幽默</option>
                  <option value="critical">批判思考</option>
                  <option value="professional">专业解读</option>
                  <option value="objective">温和客观</option>
                </select>
              </div>
            </div>

            <!-- 高级功能：多版本生成 -->
            <div class="form-group mb-5">
              <label class="block mb-2 font-medium text-gray-700">生成版本数量 (A/B 对比)</label>
              <input
                type="number"
                v-model.number="formData.versionCount"
                min="1"
                max="5"
                class="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <!-- 生成按钮 -->
            <div class="flex gap-4 mt-6">
              <button 
                @click="generateTweets"
                :disabled="isGenerating || !formData.keyword"
                class="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 disabled:opacity-60"
              >
                <span v-if="isGenerating">⚙️ 生成中...</span>
                <span v-else>✨ 生成推文</span>
              </button>
              <button 
                @click="clearForm"
                class="flex-1 px-6 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600"
              >
                🧹 清空输入
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：生成结果 -->
      <div class="results-section">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">📜 生成结果</h3>
          </div>
          <div class="card-body p-6">
            <div v-if="!generatedTweets.length" class="text-center text-gray-500 py-10">
              请输入关键词并点击“生成推文”
            </div>
            <div v-else>
              <div v-for="(item, index) in generatedTweets" :key="index" class="mb-6 p-4 border border-gray-200 rounded-lg">
                <p class="text-gray-800 text-lg leading-relaxed mb-2 break-words">{{ item.content }}</p>
                <div class="flex flex-wrap gap-2 mb-2">
                  <span v-for="tag in item.tags" :key="tag" class="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">{{ tag }}</span>
                </div>
                <div class="flex gap-2 text-gray-600 text-sm mb-2">
                  <span>人设: {{ personaDisplay(item.persona) }}</span>
                  <span>风格: {{ toneDisplay(item.tone) }}</span>
                  <span>政治倾向: {{ selectedAccount?.politicalOrientation || '未设置' }}</span>
                  <span>语言: {{ languageDisplay(item.language) }}</span>
                  <span>国家: {{ countryDisplay(item.targetCountry) }}</span>
                </div>
                <div class="flex gap-2">
                  <button @click="saveTweet(item)" class="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">💾 保存</button>
                  <button @click="publishTweet(item)" class="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-sm">📢 发布</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 下方：历史记录 -->
    <div v-if="historyData.length" class="grid gap-6">
      <div class="card bg-white rounded-xl shadow-md border border-gray-200">
        <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
          <h3 class="text-xl font-semibold text-gray-800">📈 历史生成记录</h3>
        </div>
        <div class="card-body p-6">
          <ul class="list-disc pl-5 text-gray-700">
            <li v-for="(item, index) in historyData" :key="index">
              <strong>[{{ personaDisplay(item.persona) }} | {{ toneDisplay(item.tone) }} | {{ languageDisplay(item.language) }}]</strong> {{ item.content }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { generateTweetsForKeywords, TweetItem } from '../stores/twitter_body'
import { useTwitterStore } from '../stores/twitter'

const twitterStore = useTwitterStore()

const formData = reactive({
  keyword: '',
  language: 'zh',
  targetCountry: '',
  accountId: '',
  persona: '',
  tone: '',
  versionCount: 1
})

const generatedTweets = ref<TweetItem[]>([])
const isGenerating = ref(false)
const historyData = ref<TweetItem[]>([])

// 选中账号
const selectedAccount = computed(() => {
  return twitterStore.accounts.find(acc => acc.id === formData.accountId) || null
})

// 当选中账号变化时，自动填充人设和风格（可手动覆盖）
watch(selectedAccount, (acc) => {
  if (acc) {
    formData.persona = acc.persona || ''
    formData.tone = acc.tone || ''
    // 如果账号没有设置目标国家，使用账号的国家
    if (!formData.targetCountry && acc.country) {
      // 将中文国家名映射到表单值
      const countryMap: Record<string, string> = {
        '中国': 'china',
        '美国': 'usa',
        '菲律宾': 'philippines',
        '越南': 'vietnam'
      }
      formData.targetCountry = countryMap[acc.country] || ''
    }
  }
}, { immediate: true })

// 生成推文
const generateTweets = async () => {
  if (!formData.keyword) return
  isGenerating.value = true

  const tweets = generateTweetsForKeywords(
    formData.keyword,
    formData.language,
    formData.persona,
    formData.tone,
    formData.versionCount,
    formData.targetCountry
  )

  generatedTweets.value = tweets
  historyData.value.unshift(...tweets)

  await nextTick()
  isGenerating.value = false
}

// 清空表单
const clearForm = () => {
  formData.keyword = ''
  formData.language = 'zh'
  formData.targetCountry = ''
  formData.accountId = ''
  formData.persona = ''
  formData.tone = ''
  formData.versionCount = 1
  generatedTweets.value = []
}

// 保存和发布（示例）
const saveTweet = (item: TweetItem) => alert(`推文已保存:\n${item.content}`)
const publishTweet = (item: TweetItem) => alert(`推文已发布:\n${item.content}`)

// 显示中文标签映射
const personaDisplay = (p: string) => {
  const map: Record<string, string> = {
    observer: '国际事务观察员',
    techReviewer: '科技创新评论员',
    socialAnalyst: '社会热点解读者',
    financeAnalyst: '财经分析师',
    cultureCritic: '文化评论者'
  }
  return map[p] || p
}

const toneDisplay = (t: string) => {
  const map: Record<string, string> = {
    rational: '理性分析',
    humorous: '轻松幽默',
    critical: '批判思考',
    professional: '专业解读',
    objective: '温和客观'
  }
  return map[t] || t
}

const languageDisplay = (l: string) => {
  const map: Record<string, string> = {
    zh: '中文',
    en: 'English',
    fil: 'Filipino',
    vi: 'Tiếng Việt'
  }
  return map[l] || l
}

const countryDisplay = (c?: string) => {
  const map: Record<string, string> = {
    china: '中国',
    usa: '美国',
    philippines: '菲律宾',
    vietnam: '越南'
  }
  return c ? map[c] || c : '默认'
}
</script>

<style scoped>
.content-generation-system {
  background: #f8fafc;
}
.break-words {
  word-break: break-word;
}
</style>
