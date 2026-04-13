<template>
    <div class="graph-viewer bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div class="graph-header flex justify-between items-center mb-4">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white">相关知识图谱</h3>
        <div v-if="graphData" class="graph-stats flex gap-2">
          <span class="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
            节点: {{ graphData.stats?.nodes_count || graphData.nodes.length }}
          </span>
          <span class="px-3 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
            关系: {{ graphData.stats?.edges_count || graphData.edges.length }}
          </span>
        </div>
      </div>
      
      <div v-if="!graphData" class="no-graph flex items-center justify-center py-20">
        <div class="text-center">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">暂无图谱数据</p>
        </div>
      </div>
      
      <div v-else-if="graphData.nodes.length === 0" class="no-graph flex items-center justify-center py-20">
        <div class="text-center">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ graphData.note || '暂无相关节点' }}</p>
        </div>
      </div>
      
      <div v-else ref="graphContainer" class="graph-container w-full h-[500px] border border-gray-200 dark:border-gray-700 rounded-lg" style="min-height: 500px;"></div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
  import * as echarts from 'echarts'
  
  interface GraphNode {
    id: string
    text?: string
    label?: string
  }
  
  interface GraphEdge {
    source: string
    target: string
    label?: string
  }
  
  interface GraphData {
    nodes: GraphNode[]
    edges: GraphEdge[]
    stats?: {
      nodes_count?: number
      edges_count?: number
    }
    note?: string
  }
  
  const props = defineProps<{
    graphData: GraphData | null
  }>()
  
  const graphContainer = ref<HTMLDivElement | null>(null)
  let chartInstance: echarts.ECharts | null = null
  
  const renderGraph = () => {
    if (!props.graphData || props.graphData.nodes.length === 0) {
      console.log('GraphViewer: 没有数据或节点为空', props.graphData)
      return
    }
  
    nextTick(() => {
      if (!graphContainer.value) {
        console.log('GraphViewer: 容器元素不存在')
        return
      }
  
      // 确保容器有尺寸
      if (graphContainer.value.offsetWidth === 0 || graphContainer.value.offsetHeight === 0) {
        console.log('GraphViewer: 容器尺寸为0，延迟渲染')
        setTimeout(() => renderGraph(), 100)
        return
      }
  
      console.log('GraphViewer: 开始渲染图谱', {
        nodes: props.graphData.nodes.length,
        edges: props.graphData.edges.length,
        data: props.graphData
      })
  
      // 销毁之前的实例
      if (chartInstance) {
        chartInstance.dispose()
        chartInstance = null
      }
  
      // 创建新的图表实例
      try {
        chartInstance = echarts.init(graphContainer.value)
      } catch (error) {
        console.error('GraphViewer: ECharts 初始化失败', error)
        return
      }
  
      // 准备节点数据
      const nodes = props.graphData.nodes.map(node => ({
        id: String(node.id),
        name: node.text || node.label || String(node.id),
        category: node.label || 'default',
        symbolSize: 30,
        label: {
          show: true
        }
      }))
  
      // 准备边数据
      const links = props.graphData.edges.map(edge => ({
        source: String(edge.source),
        target: String(edge.target),
        value: edge.label || '',
        label: {
          show: true,
          formatter: edge.label || ''
        }
      }))
  
      // 获取所有类别
      const categories = [...new Set(props.graphData.nodes.map(n => n.label || 'default'))].map(name => ({
        name: String(name)
      }))
  
      const option: echarts.EChartsOption = {
        tooltip: {
          trigger: 'item',
          formatter: (params: any) => {
            if (params.dataType === 'node') {
              return `<strong>${params.data.name}</strong><br/>类型: ${params.data.category || '未知'}`
            } else if (params.dataType === 'edge') {
              return params.data.label?.formatter || params.data.value || '关系'
            }
            return ''
          }
        },
        legend: categories.length > 0 ? [{
          data: categories.map(c => c.name),
          orient: 'vertical',
          left: 'left',
          top: 20
        }] : undefined,
        series: [{
          type: 'graph',
          layout: 'force',
          data: nodes,
          links: links,
          categories: categories,
          roam: true,
          draggable: true,
          label: {
            show: true,
            position: 'right',
            formatter: '{b}',
            fontSize: 11
          },
          edgeLabel: {
            fontSize: 9,
            show: true,
            formatter: (params: any) => {
              return params.data?.label?.formatter || params.data?.value || ''
            }
          },
          force: {
            repulsion: 800,
            edgeLength: [80, 150],
            gravity: 0.08,
            layoutAnimation: true
          },
          emphasis: {
            focus: 'adjacency',
            label: {
              fontSize: 14
            },
            lineStyle: {
              width: 4
            }
          },
          lineStyle: {
            color: 'source',
            curveness: 0.2,
            opacity: 0.6
          }
        }]
      }
  
      try {
        chartInstance.setOption(option, true)
        console.log('GraphViewer: 图谱渲染成功')
      } catch (error) {
        console.error('GraphViewer: 设置图表选项失败', error)
      }
    })
  }
  
  const handleResize = () => {
    chartInstance?.resize()
  }
  
  watch(() => props.graphData, (newData) => {
    console.log('GraphViewer: 数据变化', newData)
    if (newData && newData.nodes && newData.nodes.length > 0) {
      renderGraph()
    }
  }, { deep: true, immediate: false })
  
  onMounted(() => {
    console.log('GraphViewer: 组件已挂载', props.graphData)
    if (props.graphData && props.graphData.nodes && props.graphData.nodes.length > 0) {
      renderGraph()
    }
    window.addEventListener('resize', handleResize)
  })
  
  onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
    if (chartInstance) {
      chartInstance.dispose()
      chartInstance = null
    }
  })
  </script>
  
  <style scoped>
  .graph-viewer {
    transition: all 0.3s ease;
  }
  </style>
  
  