<template>
  <div class="min-h-screen p-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- 页面标题 -->
    <header class="mb-8">
      <h1 class="text-3xl font-bold mb-2 text-gray-800 dark:text-white">🌟 知识图谱</h1>
      <p class="text-gray-600 dark:text-gray-400">基于知识图谱的智能查询与可视化系统</p>
    </header>

    <!-- 查询配置区域 -->
    <div class="card mb-6">
      <div class="space-y-4">
        <!-- 查询模式选择 -->
        <div class="flex items-center gap-6">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">查询模式：</label>
          <div class="flex gap-4">
            <label class="flex items-center cursor-pointer">
              <input
                type="radio"
                v-model="isGlobal"
                :value="false"
                @change="handleModeChange"
                class="mr-2"
              />
              <span class="text-sm text-gray-700 dark:text-gray-300">单文档查询</span>
            </label>
            <label class="flex items-center cursor-pointer">
              <input
                type="radio"
                v-model="isGlobal"
                :value="true"
                @change="handleModeChange"
                class="mr-2"
              />
              <span class="text-sm text-gray-700 dark:text-gray-300">全局查询</span>
            </label>
          </div>
        </div>

        <!-- 文档选择或上传 -->
        <div v-if="!isGlobal" class="space-y-3">
          <div class="flex items-center gap-4">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[80px]">文档来源：</label>
            <div class="flex gap-3">
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  v-model="documentSource"
                  value="existing"
                  @change="handleDocumentSourceChange"
                  class="mr-2"
                />
                <span class="text-sm text-gray-700 dark:text-gray-300">选择已有文档</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  v-model="documentSource"
                  value="upload"
                  @change="handleDocumentSourceChange"
                  class="mr-2"
                />
                <span class="text-sm text-gray-700 dark:text-gray-300">上传新文档</span>
              </label>
            </div>
          </div>

          <!-- 选择已有文档 -->
          <div v-if="documentSource === 'existing'" class="flex items-center gap-4">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[80px]">选择文档：</label>
            <div class="flex-1 flex items-center gap-2">
              <select
                v-model="selectedCase"
                class="flex-1 max-w-md px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">请选择文档</option>
                <option v-for="item in cases" :key="item.case_hash" :value="item.case_hash">
                  {{ item.case_name }}
                </option>
              </select>
              <button
                @click="loadCases"
                class="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
                title="刷新文档列表"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          </div>

          <!-- 上传新文档 -->
          <div v-if="documentSource === 'upload'" class="space-y-3">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">上传文档：</label>
            
            <!-- 文件上传拖拽区域 -->
            <div
              @drop.prevent="handleDrop"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @dragenter.prevent
              :class="[
                'border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer',
                isDragging
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10',
                uploading || processing ? 'pointer-events-none opacity-50' : ''
              ]"
              @click="triggerFileInput"
            >
              <input
                ref="fileInputRef"
                type="file"
                class="hidden"
                accept=".pdf,.txt,.doc,.docx,.md"
                @change="handleFileSelect"
                :disabled="uploading || processing"
              />
              
              <div v-if="!selectedFile" class="space-y-2">
                <svg class="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <div>
                  <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
                    拖拽文件到此处或 <span class="text-blue-600 dark:text-blue-400">点击选择文件</span>
                  </p>
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    支持 PDF、TXT、DOC、DOCX、MD 格式
                  </p>
                </div>
              </div>
              
              <div v-else class="space-y-2">
                <svg class="mx-auto h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ selectedFile.name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    文件大小: {{ formatFileSize(selectedFile.size) }}
                  </p>
                </div>
                <button
                  v-if="!uploading && !processing"
                  @click.stop="clearFile"
                  class="px-3 py-1 text-xs text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  重新选择
                </button>
              </div>
            </div>

            <!-- 上传按钮 -->
            <div v-if="selectedFile && !uploading && !processing" class="flex justify-center">
              <button
                @click="uploadFile"
                class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                上传并处理文档
              </button>
            </div>

            <!-- 处理进度 -->
            <div v-if="uploading || processing" class="space-y-2">
              <div class="flex items-center gap-2">
                <svg class="animate-spin h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span class="text-sm text-gray-700 dark:text-gray-300">{{ uploading ? '上传中...' : progressMessage || '处理中...' }}</span>
              </div>
              <div v-if="processing" class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  :style="{ width: `${progressPercentage}%` }"
                ></div>
              </div>
              <p v-if="processing" class="text-xs text-gray-500 dark:text-gray-400 text-center">
                {{ progressPercentage < 100 ? '正在处理文档，预计需要 30-60 秒...' : '处理完成！' }}
              </p>
            </div>
          </div>
        </div>

        <!-- 查询输入 -->
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">输入查询：</label>
          <div class="flex gap-3">
            <textarea
              v-model="question"
              placeholder="输入您的问题，系统将自动生成相关知识图谱..."
              rows="3"
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              :disabled="sending || processing"
              @keydown.ctrl.enter="handleQuery"
            ></textarea>
            <button
              @click="handleQuery"
              :disabled="!question.trim() || (!isGlobal && !selectedCase && documentSource !== 'upload') || sending || processing"
              class="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <svg v-if="!sending" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <svg v-else class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ sending ? '查询中...' : '开始解析' }}
            </button>
          </div>
          <p class="text-xs text-gray-500 dark:text-gray-400">提示：按 Ctrl+Enter 快速发送</p>
        </div>
      </div>
    </div>

    <!-- 查询结果区域 -->
    <div v-if="queryResult" class="card mb-6">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">查询结果</h2>
      <div class="prose dark:prose-invert max-w-none">
        <p class="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{{ queryResult }}</p>
      </div>
    </div>

    <!-- 知识图谱展示区域 -->
    <GraphViewer :graphData="graphData" />
    
    <!-- 调试信息（开发时可见） -->
    <div v-if="graphData && isDev" class="card mt-6 text-xs">
      <details>
        <summary class="cursor-pointer text-gray-600 dark:text-gray-400">调试信息（点击展开）</summary>
        <pre class="mt-2 p-4 bg-gray-100 dark:bg-gray-900 rounded overflow-auto max-h-96">{{ JSON.stringify(graphData, null, 2) }}</pre>
      </details>
    </div>

    <!-- 空状态 -->
    <div v-if="!graphData && !queryResult && !sending" class="card text-center py-20">
      <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
      <p class="text-gray-500 dark:text-gray-400">请输入查询问题，系统将为您生成相关知识图谱</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import GraphViewer from '../components/GraphViewer.vue'
import { getCases, streamQuery, uploadDocument, type GraphData } from '../api/index'
import axios from 'axios'

interface Case {
  case_hash: string
  case_name: string
}

const isGlobal = ref(false)
const selectedCase = ref('')
const cases = ref<Case[]>([])
const question = ref('')
const sending = ref(false)
const queryResult = ref('')
const graphData = ref<GraphData | null>(null)
const isDev = import.meta.env.DEV
const documentSource = ref<'existing' | 'upload'>('existing')
const newlyUploadedCaseHash = ref<string | null>(null)

// 文件上传相关
const fileInputRef = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const isDragging = ref(false)
const uploading = ref(false)
const processing = ref(false)
const progressPercentage = ref(0)
const progressMessage = ref('')
const progressStatus = ref('')
let progressInterval: ReturnType<typeof setInterval> | null = null

// 格式化文件大小
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// 触发文件选择
const triggerFileInput = () => {
  if (!uploading.value && !processing.value) {
    fileInputRef.value?.click()
  }
}

// 处理文件选择
const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
  }
}

// 处理拖拽
const handleDrop = (event: DragEvent) => {
  isDragging.value = false
  if (uploading.value || processing.value) return
  
  if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
    selectedFile.value = event.dataTransfer.files[0]
  }
}

// 清除文件
const clearFile = () => {
  selectedFile.value = null
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

// 轮询查询进度
const checkProgress = async (fileHash: string) => {
  try {
    const response = await axios.get(`/api/documents/progress/${fileHash}`)
    const data = response.data
    
    if (data && (data.success !== false) && data.data) {
      const { status, progress, message, nodes_count, relationships_count } = data.data
      
      progressPercentage.value = progress || 0
      progressMessage.value = message || '处理中...'
      
      // 更新状态
      if (status === 'completed' || status === 'done') {
        progressStatus.value = 'success'
        
        // 停止轮询
        if (progressInterval) {
          clearInterval(progressInterval)
          progressInterval = null
        }
        
        // 刷新文档列表
        await loadCases()
        
        // 查找刚上传的文档并自动选择
        if (newlyUploadedCaseHash.value) {
          selectedCase.value = newlyUploadedCaseHash.value
          // 切换到选择已有文档模式
          documentSource.value = 'existing'
        }
        
        // 显示完成提示
        progressMessage.value = `处理完成！节点: ${nodes_count || 0}, 关系: ${relationships_count || 0}`
        
        // 3秒后隐藏进度条
        setTimeout(() => {
          processing.value = false
          progressPercentage.value = 0
          progressMessage.value = ''
          selectedFile.value = null
          newlyUploadedCaseHash.value = null
        }, 3000)
        
      } else if (status === 'failed' || status === 'error') {
        processing.value = false
        progressPercentage.value = 0
        progressMessage.value = ''
        
        // 停止轮询
        if (progressInterval) {
          clearInterval(progressInterval)
          progressInterval = null
        }
        
        alert(`处理失败: ${message || '未知错误'}`)
      }
    }
  } catch (error) {
    console.error('查询进度失败:', error)
  }
}

// 上传文件
const uploadFile = async () => {
  if (!selectedFile.value) {
    alert('请先选择文件')
    return
  }

  uploading.value = true
  processing.value = false
  progressPercentage.value = 0
  progressMessage.value = ''
  
  try {
    const res: any = await uploadDocument(selectedFile.value)
    console.log('上传响应:', res)
    
    // 处理不同的响应格式
    // 由于 axios 拦截器已经处理了 response.data，所以 res 就是实际的数据
    if (res && (res.success !== false)) {
      const fileHash = res.data?.file_hash || res.file_hash || res.data?.task_id || res.task_id
      const caseHash = res.data?.case_hash || res.case_hash
      
      // 保存新上传的文档hash
      if (caseHash) {
        newlyUploadedCaseHash.value = caseHash
      }
      
      if (fileHash) {
        // 显示进度条
        uploading.value = false
        processing.value = true
        progressPercentage.value = 0
        progressMessage.value = '开始处理文档...'
        progressStatus.value = ''
        
        // 开始轮询进度（每2秒查询一次）
        if (progressInterval) {
          clearInterval(progressInterval)
        }
        progressInterval = setInterval(() => {
          checkProgress(fileHash)
        }, 2000)
        
        // 立即查询一次
        setTimeout(() => checkProgress(fileHash), 1000)
      } else if (caseHash) {
        // 如果直接返回了case_hash，说明处理完成
        newlyUploadedCaseHash.value = caseHash
        selectedCase.value = caseHash
        documentSource.value = 'existing'
        await loadCases()
        selectedFile.value = null
        uploading.value = false
        alert('文件上传并处理成功！')
      } else {
        // 如果没有返回file_hash，可能直接处理完成了
        await loadCases()
        selectedFile.value = null
        uploading.value = false
        alert('文件上传成功！')
      }
    } else {
      throw new Error((res as any)?.message || (res as any)?.error || '上传失败')
    }
  } catch (error: any) {
    console.error('上传失败:', error)
    const errorMessage = error?.response?.data?.message || error?.message || error?.error || '未知错误'
    alert('上传失败: ' + errorMessage)
    uploading.value = false
    processing.value = false
  }
}

// 加载文档列表
const loadCases = async () => {
  try {
    const res: any = await getCases()
    // 处理不同的响应格式
    // 由于 axios 拦截器已经处理了 response.data，所以 res 就是实际的数据
    if (res && (res.success !== false)) {
      cases.value = res.data?.cases || res.cases || []
    } else {
      cases.value = []
    }
  } catch (error) {
    console.error('加载文档列表失败:', error)
    cases.value = []
  }
}

// 处理模式切换
const handleModeChange = () => {
  if (isGlobal.value) {
    selectedCase.value = ''
    documentSource.value = 'existing'
    newlyUploadedCaseHash.value = null
  }
}

// 处理文档来源切换
const handleDocumentSourceChange = () => {
  if (documentSource.value === 'existing') {
    selectedFile.value = null
    newlyUploadedCaseHash.value = null
  } else {
    selectedCase.value = ''
  }
}

// 处理查询
const handleQuery = async () => {
  if (!question.value.trim()) {
    alert('请输入查询问题')
    return
  }
  
  // 确定使用的文档hash
  let caseHashToUse = ''
  if (!isGlobal.value) {
    if (documentSource.value === 'upload' && newlyUploadedCaseHash.value) {
      caseHashToUse = newlyUploadedCaseHash.value
    } else if (documentSource.value === 'existing' && selectedCase.value) {
      caseHashToUse = selectedCase.value
    } else {
      alert('请先选择或上传文档')
      return
    }
  }

  sending.value = true
  queryResult.value = ''
  graphData.value = null

  try {
    await streamQuery(
      question.value,
      isGlobal.value,
      caseHashToUse,
      (chunk) => {
        // 接收文本内容
        queryResult.value += chunk
      },
      (graph) => {
        // 接收图谱数据
        console.log('Knowledge_Graph: 接收到图谱数据', graph)
        graphData.value = graph
      }
    )
  } catch (error) {
    console.error('查询失败:', error)
    queryResult.value = '抱歉，查询出错了。' + (error instanceof Error ? error.message : '')
  } finally {
    sending.value = false
  }
}

onMounted(() => {
  loadCases()
})

onBeforeUnmount(() => {
  // 清理定时器
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
})
</script>

<style scoped>
.card {
  @apply bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-all;
}
</style>
  