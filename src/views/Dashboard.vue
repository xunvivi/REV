<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8 space-y-10 transition">
    <!-- ===== 顶部标题 ===== -->
    <header class="text-center space-y-2">
      <h1 class="text-3xl sm:text-4xl font-extrabold text-blue-700 dark:text-blue-400 tracking-tight">
        🌏 国际舆情议题智能分析系统
      </h1>
      <p class="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
        配置议题参数、选择国家与平台，系统将自动生成多维分析与传播策略。
      </p>
    </header>

    <!-- ===== 议题配置面板 ===== -->
    <section class="space-y-8">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        议题配置面板
      </h2>

      <!-- 三张并排卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- 卡片1：议题类型 -->
        <div class="card space-y-4">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white">议题类型</h3>
          <select v-model="selectedIssue" class="w-full rounded-lg border-gray-300 dark:bg-gray-800 dark:text-white px-3 py-2">
            <option v-for="issue in issueOptions" :key="issue">{{ issue }}</option>
          </select>

          <div class="flex gap-2">
            <input
              v-model="customIssue"
              placeholder="输入自定义议题..."
              class="flex-1 rounded-lg border-gray-300 dark:bg-gray-800 dark:text-white px-3 py-2"
            />
            <button
              @click="addCustomIssue"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition">
              添加
            </button>
          </div>
        </div>

        <!-- 卡片2：国家选择 -->
        <div class="card space-y-4">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white">涉及国家</h3>
          <div class="flex flex-wrap gap-3">
            <label
              v-for="country in countryOptions"
              :key="country"
              class="flex items-center space-x-1 cursor-pointer hover:scale-105 transition">
              <input type="checkbox" v-model="selectedCountries" :value="country" />
              <span>{{ country }}</span>
            </label>
          </div>
        </div>

        <!-- 卡片3：社交平台 -->
        <div class="card space-y-4">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white">社交平台</h3>
          <div class="flex flex-wrap gap-3">
            <label
              v-for="platform in platformOptions"
              :key="platform"
              class="flex items-center space-x-1 cursor-pointer hover:scale-105 transition">
              <input type="checkbox" v-model="selectedPlatforms" :value="platform" />
              <span>{{ platform }}</span>
            </label>
          </div>
        </div>
      </div>

      <!-- 保存按钮 -->
      <div class="flex justify-center mt-8">
        <button
          @click="saveSettings"
          class="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-lg font-semibold transition-transform hover:scale-[1.03]">
          💾 保存设置
        </button>
      </div>
    </section>

    <!-- 数据统计 -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="stat-card">
        <h4 class="text-gray-500 dark:text-gray-400">当前议题</h4>
        <p class="text-2xl font-bold">{{ selectedIssue }}</p>
      </div>
      <div class="stat-card">
        <h4 class="text-gray-500 dark:text-gray-400">国家数量</h4>
        <p class="text-2xl font-bold">{{ selectedCountries.length }}</p>
      </div>
      <div class="stat-card">
        <h4 class="text-gray-500 dark:text-gray-400">平台数量</h4>
        <p class="text-2xl font-bold">{{ selectedPlatforms.length }}</p>
      </div>
    </section>

    <!-- 舆情趋势折线图 -->
    <!-- <section class="mt-10 space-y-4">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">
        📈 舆情热度趋势
      </h2>
      <div ref="chartRef" class="w-full h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-inner"></div>
    </section> -->

    <!-- 平台热度占比饼图 -->
    <!-- <section class="mt-10 space-y-4">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">
        🥧 平台热度占比
      </h2>
      <div ref="pieRef" class="w-full h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-inner"></div>
    </section> -->

    <!-- 国家热度柱状图 -->
    <!-- <section class="mt-10 space-y-4">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">
        📊 国家热度对比
      </h2>
      <div ref="barRef" class="w-full h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-inner"></div>
    </section> -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'

// ===== 数据源 =====
const issueOptions = ref(['南海争端', '区域安全', '经贸合作', '渔业纠纷'])
const countryOptions = ref(['中国', '菲律宾', '越南', '美国'])
const platformOptions = ref(['Twitter', 'Facebook', 'TikTok', 'YouTube'])

// ===== 状态绑定 =====
const selectedIssue = ref(issueOptions.value[0])
const customIssue = ref('')
const selectedCountries = ref<string[]>([])
const selectedPlatforms = ref<string[]>(['Twitter', 'Facebook'])
const chartRef = ref<HTMLDivElement | null>(null)
const pieRef = ref<HTMLDivElement | null>(null)
const barRef = ref<HTMLDivElement | null>(null)

let chartInstance: echarts.ECharts | null = null
let pieInstance: echarts.ECharts | null = null
let barInstance: echarts.ECharts | null = null

// ===== 添加自定义议题 =====
const addCustomIssue = () => {
  const newIssue = customIssue.value.trim()
  if (newIssue && !issueOptions.value.includes(newIssue)) {
    issueOptions.value.push(newIssue)
    selectedIssue.value = newIssue
    customIssue.value = ''
  }
}

// ===== 保存设置 =====
const saveSettings = () => {
  updateCharts()
  alert(`✅ 设置已保存：\n议题：${selectedIssue.value}\n国家：${selectedCountries.value.join(', ')}\n平台：${selectedPlatforms.value.join(', ')}`)
}

// ===== 初始化图表 =====
const initCharts = () => {
  if (chartRef.value) chartInstance = echarts.init(chartRef.value)
  if (pieRef.value) pieInstance = echarts.init(pieRef.value)
  if (barRef.value) barInstance = echarts.init(barRef.value)

  updateCharts()
}

// ===== 更新图表 =====
const updateCharts = () => {
  if (!chartInstance || !pieInstance || !barInstance) return

  // ---- 折线图 ----
  const lineSeries = selectedPlatforms.value.map(platform => ({
    name: platform,
    type: 'line',
    smooth: true,
    data: Array.from({ length: 7 }, () => Math.round(Math.random() * 200 + 50)),
    lineStyle: { width: 3 },
    symbol: 'circle'
  }))

  chartInstance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { top: '5%', textStyle: { color: '#999' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
    yAxis: { type: 'value' },
    title: {
      text: `“${selectedIssue.value}” 舆情热度趋势`,
      left: 'center',
      textStyle: { color: '#333', fontSize: 18 }
    },
    series: lineSeries
  })

  // ---- 饼图 ----
  const pieData = selectedPlatforms.value.map(platform => ({
    name: platform,
    value: Math.round(Math.random() * 1000 + 200)
  }))

  pieInstance.setOption({
    tooltip: { trigger: 'item' },
    legend: { top: '5%', textStyle: { color: '#999' } },
    title: {
      text: `各平台热度占比`,
      left: 'center',
      textStyle: { color: '#333', fontSize: 18 }
    },
    series: [
      {
        name: '平台热度',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
        label: { show: true, formatter: '{b}: {d}%' },
        data: pieData
      }
    ]
  })

  // ---- 国家柱状图 ----
  const barData = selectedCountries.value.map(country => ({
    name: country,
    value: Math.round(Math.random() * 2000 + 500)
  }))

  barInstance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { show: false },
    xAxis: { type: 'category', data: selectedCountries.value },
    yAxis: { type: 'value' },
    title: {
      text: `国家热度对比`,
      left: 'center',
      textStyle: { color: '#333', fontSize: 18 }
    },
    series: [
      {
        name: '国家热度',
        type: 'bar',
        data: barData.map(d => d.value),
        itemStyle: { color: '#4CAF50' },
        barWidth: '40%'
      }
    ]
  })
}

onMounted(() => {
  initCharts()
  window.addEventListener('resize', () => {
    chartInstance?.resize()
    pieInstance?.resize()
    barInstance?.resize()
  })
})

// 自动刷新图表
watch([selectedIssue, selectedPlatforms, selectedCountries], updateCharts)
</script>

<style scoped>
.card {
  @apply bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 transition-transform hover:scale-[1.02];
}
.stat-card {
  @apply bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-md;
}
</style>
