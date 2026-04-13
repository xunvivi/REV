import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 300000
})

// 响应拦截器
api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API错误:', error)
    return Promise.reject(error)
  }
)

// ========== 系统状态 ==========
export const getSystemStatus = () => api.get('/system/status')
export const autoInitialize = () => api.post('/config/auto-init')

// ========== 文档管理 ==========
export const uploadDocument = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const getCases = () => api.get('/documents/cases')
export const deleteCase = (caseHash: string) => api.delete(`/documents/cases/${caseHash}`)

// ========== 查询（流式） ==========
export interface GraphNode {
  id: string
  text?: string
  label?: string
}

export interface GraphEdge {
  source: string
  target: string
  label?: string
}

export interface GraphData {
  nodes: GraphNode[]
  edges: GraphEdge[]
  stats?: {
    nodes_count?: number
    edges_count?: number
  }
  note?: string
}

export const streamQuery = async (
  question: string,
  isGlobal: boolean,
  caseHash: string,
  onChunk: (chunk: string) => void,
  onGraph?: (graph: GraphData) => void
) => {
  try {
    const response = await fetch('/api/query/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question,
        is_global_query: isGlobal,
        case_hash: caseHash
      })
    })

    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error('无法读取响应流')
    }

    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      
      const chunk = decoder.decode(value)
      const lines = chunk.split('\n')
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6)
          if (data === '[DONE]') {
            return
          }
          try {
            const json = JSON.parse(data)
            if (json.content) {
              onChunk(json.content)
            } else if (json.graph && onGraph) {
              // 接收到图谱数据
              onGraph(json.graph)
            } else if (json.error) {
              throw new Error(json.error)
            }
          } catch (e) {
            if (e instanceof Error && !e.message.includes('Unexpected')) {
              throw e
            }
            // 忽略JSON解析错误
          }
        }
      }
    }
  } catch (error) {
    console.error('流式查询错误:', error)
    throw error
  }
}

// ========== 普通查询（非流式） ==========
export const query = (data: any) => api.post('/query', data)

// ========== 新增：优化任务接口（对接DeepSeek） ==========
/**
 * 创建优化任务（调用DeepSeek大模型）
 * @param data { evaluate_task_id: 评估任务ID }
 */
export const createOptimizeTask = (data: { evaluate_task_id: number }) => api.post('/optimize/', data)

/**
 * 获取优化任务结果
 * @param taskId 优化任务ID
 */
export const getOptimizeResult = (taskId: number) => api.get(`/optimize/${taskId}`)

export default api