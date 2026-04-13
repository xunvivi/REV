<template>
  <div class="content-optimization-system max-w-7xl mx-auto p-6 font-sans">
    <!-- 页面头部 + 面包屑导航 -->
    <div class="header mb-8">
      <div class="breadcrumb text-sm text-gray-500 mb-4">
        <router-link to="/ContentEvaluationSystem" class="hover:text-blue-500">跨文化评估</router-link>
        <span class="mx-2">→</span>
        <span class="text-gray-800 font-medium">跨文化优化</span>
      </div>
      <h1 class="text-4xl font-bold text-gray-800 text-center">社交媒体跨文化传播力优化</h1>
      <p class="text-lg text-gray-500 text-center mt-2">基于评估结果的智能文案优化 & 一键发布</p>
    </div>

    <!-- 主要内容区域：重新调整布局结构 -->
    <div class="main-grid mb-8">
      <!-- 左侧：原始内容 + 调用优化按钮（移除核心评估得分） -->
      <div class="original-section">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200 h-full">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">📋 原始评估信息</h3>
          </div>
          <div class="card-body p-6 overflow-auto">
            <!-- 无数据提示 -->
            <div v-if="!originalData" class="empty-state text-center text-gray-500 py-10">
              <p>未获取到评估数据，请先完成评估</p>
              <button 
                @click="goBackToEvaluation"
                class="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm"
              >
                返回评估页面
              </button>
            </div>

            <!-- 有数据时展示 -->
            <div v-else class="original-info">
              <!-- 1. 原始文案 -->
              <div class="mb-6">
                <h4 class="font-medium text-gray-700 mb-2">原始内容</h4>
                <div class="p-4 bg-gray-50 rounded-lg border border-gray-200 whitespace-pre-wrap">
                  {{ originalData.formData.content }}
                </div>
              </div>

              <!-- 2. 调用大模型优化按钮（移到原始内容下方） -->
              <div class="optimize-actions mb-6">
                <button 
                  @click="callOptimizeModel" 
                  :disabled="isOptimizing || !originalData"
                  class="w-full px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed mb-4"
                >
                  <span v-if="isOptimizing">🔄 正在智能优化...</span>
                  <span v-else>📝 调用大模型优化文案</span>
                </button>
                <p class="text-sm text-gray-500 text-center">优化基于原始评估的分数和建议，适配目标文化特性</p>
              </div>

              <!-- 3. 原始优化建议（保留） -->
              <div class="mt-6">
                <h4 class="font-medium text-gray-700 mb-2">原始优化建议</h4>
                <ul class="space-y-2 text-sm text-gray-600">
                  <li class="p-2 bg-blue-50 rounded border-l-2 border-blue-500" 
                      v-for="(suggestion, index) in originalData.evaluationResults.optimizeSuggestions" 
                      :key="index">
                    {{ index+1 }}. {{ suggestion }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：核心评估得分（顶部） + 优化结果区（下方） + 发布区域（底部） -->
      <div class="optimize-section">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200 h-full">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">📊 核心评估得分</h3>
          </div>
          <div class="card-body p-6">
            <!-- 核心评估得分（从左侧迁移到这里） -->
            <div v-if="originalData" class="core-score mb-8">
              <div class="overall-score text-center mb-4">
                <div class="score-value text-3xl font-bold text-blue-500">{{ originalData.evaluationResults.overallScore }}</div>
                <div class="score-label text-sm text-gray-500">原始综合得分</div>
              </div>
              <div class="indicators-list space-y-3">
                <div class="indicator-item" v-for="(item, key) in primaryIndicators" :key="key">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-sm text-gray-700">{{ item.label }}</span>
                    <span class="text-sm font-bold text-blue-500">{{ originalData.evaluationResults[key] }}分</span>
                  </div>
                  <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-blue-500" 
                      :style="{ width: (originalData.evaluationResults[key]/100)*100 + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 优化后文案：拆分为三个模型专属编辑框 + 勾选选择框 -->
            <div v-if="originalData" class="optimize-models-container mb-8">
              <h4 class="font-medium text-gray-700 mb-4">优化后文案（勾选要发布的版本）</h4>
              
              <!-- 1. DeepSeek优化框 + 选择框 -->
              <div class="model-card mb-4 border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row gap-4">
                <div class="flex-1">
                  <div class="model-label mb-2 font-medium text-gray-800 flex items-center">
                    <span class="inline-block w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    DeepSeek优化方案
                  </div>
                  <textarea 
                    v-model="optimizedContent.deepseek"
                    placeholder="DeepSeek模型优化后的文案将展示在这里..."
                    class="w-full p-4 border border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-purple-500"
                    rows="4"
                  ></textarea>
                </div>
                <!-- 选择框：垂直居中 -->
                <div class="flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="check-deepseek"
                    v-model="checkedModels.deepseek"
                    class="w-5 h-5 text-purple-500 accent-purple-500 cursor-pointer"
                    :disabled="!optimizedContent.deepseek.trim()"
                  >
                </div>
              </div>

              <!-- 2. Kimi优化框 + 选择框 -->
              <div class="model-card mb-4 border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row gap-4">
                <div class="flex-1">
                  <div class="model-label mb-2 font-medium text-gray-800 flex items-center">
                    <span class="inline-block w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                    Kimi优化方案
                  </div>
                  <textarea 
                    v-model="optimizedContent.kimi"
                    placeholder="Kimi模型优化后的文案将展示在这里..."
                    class="w-full p-4 border border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-orange-500"
                    rows="4"
                  ></textarea>
                </div>
                <div class="flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="check-kimi"
                    v-model="checkedModels.kimi"
                    class="w-5 h-5 text-orange-500 accent-orange-500 cursor-pointer"
                    :disabled="!optimizedContent.kimi.trim()"
                  >
                </div>
              </div>

              <!-- 3. Qwen优化框 + 选择框 -->
              <div class="model-card border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row gap-4">
                <div class="flex-1">
                  <div class="model-label mb-2 font-medium text-gray-800 flex items-center">
                    <span class="inline-block w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                    Qwen优化方案
                  </div>
                  <textarea 
                    v-model="optimizedContent.qwen"
                    placeholder="Qwen模型优化后的文案将展示在这里..."
                    class="w-full p-4 border border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-teal-500"
                    rows="4"
                  ></textarea>
                </div>
                <div class="flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="check-qwen"
                    v-model="checkedModels.qwen"
                    class="w-5 h-5 text-teal-500 accent-teal-500 cursor-pointer"
                    :disabled="!optimizedContent.qwen.trim()"
                  >
                </div>
              </div>
            </div>

            <!-- 优化效果预览（保留） -->
            <div v-if="optimizeResults" class="optimize-preview mb-8">
              <h4 class="font-medium text-gray-700 mb-3">优化效果预估</h4>
              <div class="preview-grid grid-cols-2 gap-4">
                <div class="preview-item text-center p-3 bg-gray-50 rounded-lg">
                  <div class="text-xs text-gray-500 mb-1">原始综合得分</div>
                  <div class="text-xl font-bold text-blue-500">{{ originalData.evaluationResults.overallScore }}</div>
                </div>
                <div class="preview-item text-center p-3 bg-green-50 rounded-lg">
                  <div class="text-xs text-gray-500 mb-1">优化后预估得分</div>
                  <div class="text-xl font-bold text-green-600">{{ optimizeResults.estimated_score || 0 }}</div>
                </div>
              </div>
              <div class="mt-4">
                <h5 class="text-sm font-medium text-gray-700 mb-2">优化核心改进点</h5>
                <ul class="space-y-1 text-sm text-gray-600">
                  <li v-for="(point, index) in optimizeResults.improvement_points" :key="index">
                    ✅ {{ point }}
                  </li>
                </ul>
              </div>
            </div>

            <!-- ========== 新增：发布区域（下拉选择账号 + 发布按钮） ========== -->
            <div v-if="originalData" class="publish-section border-t border-gray-200 pt-6 mt-6">
              <h4 class="font-medium text-gray-700 mb-4">📤 发布设置</h4>
              
              <div class="publish-form space-y-4">
                <!-- 1. 下拉选择发布账号（模拟数据，无accountAPI时使用） -->
                <div>
                  <label class="block text-sm text-gray-700 mb-1">选择发布账号</label>
                  <select
                    v-model="selectedAccountId"
                    class="w-full p-3 border border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500 cursor-pointer"
                    :disabled="isPublishing"
                  >
                    <option value="">-- 请选择要发布的Twitter账号 --</option>
                    <option v-for="account in accounts" :key="account.id" :value="account.id">
                      {{ account.username }} (@{{ account.screen_name }})
                    </option>
                  </select>
                  <p v-if="!accounts.length" class="text-xs text-gray-500 mt-1">暂无可用账号，请先添加Twitter账号</p>
                </div>

                <!-- 2. 发布按钮 -->
                <div class="button-group flex gap-4">
                  <button 
                    @click="publishSelectedContent"
                    :disabled="isPublishing || !hasSelectedContent || !selectedAccountId"
                    class="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <span v-if="isPublishing">🔄 发布中...</span>
                    <span v-else>🚀 发布勾选的文案</span>
                  </button>
                  
                  <!-- 重置勾选按钮 -->
                  <button 
                    @click="resetSelection"
                    :disabled="isPublishing"
                    class="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    ↺ 重置选择
                  </button>
                </div>
              </div>
            </div>

            <!-- 底部操作按钮（保留：保存/返回） -->
            <div class="button-row flex gap-4 mt-6" v-if="originalData">
              <button 
                @click="saveOptimizeResult" 
                :disabled="!hasOptimizedContent"
                class="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                💾 保存优化结果
              </button>
              <button 
                @click="goBackToEvaluation" 
                class="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
              >
                ↩️ 返回重新评估
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent, ref, reactive, onMounted, computed } from 'vue';
  import { useRouter } from 'vue-router';
  // 导入现有API（只导入已定义的，无accountAPI）
  import { evaluateAPI, optimizeAPI, publishAPI } from '@/utils/api';
  
  export default defineComponent({
    name: 'CrossCultureOptimizationSystem',
    setup() {
      const router = useRouter();
  
      // 原始评估数据（从评估页传递）
      const originalData = ref<any>(null);
      // 优化后文案：对应三个模型
      const optimizedContent = ref({
        deepseek: '',
        kimi: '',
        qwen: ''
      });
      // 勾选状态（绑定选择框）
      const checkedModels = ref({
        deepseek: false,
        kimi: false,
        qwen: false
      });
      // 发布相关状态（模拟账号数据，无accountAPI时使用）
      const accounts = ref<any[]>([
        { id: 1, username: '测试账号1', screen_name: 'test_cross_culture_1' },
        { id: 2, username: '测试账号2', screen_name: 'test_cross_culture_2' }
      ]); // 模拟可用账号，避免下拉框为空
      const selectedAccountId = ref(''); // 选中的发布账号ID
      const isPublishing = ref(false); // 发布中状态
      // 优化状态与结果
      const isOptimizing = ref(false);
      const optimizeResults = ref<any>(null);
  
      // 一级指标配置（保持不变）
      const primaryIndicators = {
        exposureScore: { label: '曝光度得分' },
        reputationScore: { label: '美誉度得分' },
        valueFitScore: { label: '价值观契合度得分' }
      };

      // 计算属性：是否有优化内容（用于保存按钮）
      const hasOptimizedContent = computed(() => {
        return !!optimizedContent.value.deepseek.trim() || 
               !!optimizedContent.value.kimi.trim() || 
               !!optimizedContent.value.qwen.trim();
      });

      // 计算属性：是否有勾选的文案（用于发布按钮）
      const hasSelectedContent = computed(() => {
        return checkedModels.value.deepseek || 
               checkedModels.value.kimi || 
               checkedModels.value.qwen;
      });
  
      // 页面加载时获取评估数据
      onMounted(() => {
        // 1. 获取评估数据（原有逻辑）
        const routeParams = router.currentRoute.value.query;
        if (routeParams.evaluationData) {
          try {
            originalData.value = JSON.parse(decodeURIComponent(routeParams.evaluationData as string));
          } catch (e) {
            console.error('解析路由参数失败:', e);
            const storageData = sessionStorage.getItem('crossCultureEvaluationData');
            if (storageData) {
              try {
                originalData.value = JSON.parse(storageData);
              } catch (parseError) {
                console.error('解析sessionStorage数据失败:', parseError);
                originalData.value = null;
              }
            }
          }
        } else {
          const storageData = sessionStorage.getItem('crossCultureEvaluationData');
          if (storageData) {
            try {
              originalData.value = JSON.parse(storageData);
            } catch (parseError) {
              console.error('解析sessionStorage数据失败:', parseError);
              originalData.value = null;
            }
          }
        }
  
        // 若仍无数据，提示并返回评估页
        if (!originalData.value) {
          alert('未获取到评估数据，请先完成跨文化评估');
          router.push('/ContentEvaluationSystem');
        } else {
          console.log('优化页面接收的评估数据：', originalData.value);
        }
      });
  
      // 调用大模型优化（适配三个模型返回）
      const callOptimizeModel = async () => {
        if (!originalData.value) return;
  
        const evaluateTaskId = originalData.value.evaluationResults?.taskId || originalData.value?.taskId;
        if (!evaluateTaskId) {
          alert('未获取到评估任务ID，无法发起优化');
          return;
        }
  
        isOptimizing.value = true;
        optimizedContent.value = { deepseek: '', kimi: '', qwen: '' };
        checkedModels.value = { deepseek: false, kimi: false, qwen: false }; // 重置勾选
        optimizeResults.value = null;
  
        try {
          const createRes = await optimizeAPI.createOptimizeTask({
            evaluate_task_id: evaluateTaskId,
            models: ['deepseek', 'kimi', 'qwen']
          });
          const createData = createRes.data;
          if (createData.code !== 200) {
            throw new Error(createData.msg || '创建优化任务失败');
          }
          const optimizeTaskId = createData.data.task_id;
          console.log('创建优化任务成功，任务ID：', optimizeTaskId);
  
          const pollOptimizeResult = async () => {
            try {
              const resultRes = await optimizeAPI.getOptimizeResult(optimizeTaskId);
              const resultData = resultRes.data;
              if (resultData.code === 200) {
                const result = resultData.data;
                console.log('优化任务轮询结果：', result);
                
                if (result.status === 1) {
                  optimizedContent.value.deepseek = result.optimized_content?.deepseek || '';
                  optimizedContent.value.kimi = result.optimized_content?.kimi || '';
                  optimizedContent.value.qwen = result.optimized_content?.qwen || '';
                  
                  optimizeResults.value = {
                    estimated_score: result.estimated_score || 0,
                    improvement_points: result.improvement_points || []
                  };
                  isOptimizing.value = false;
                } else if (result.status === 2) {
                  throw new Error('优化失败：' + (result.error_msg || '大模型处理异常'));
                } else {
                  setTimeout(pollOptimizeResult, 1000);
                }
              } else {
                throw new Error(resultData.msg || '查询优化结果失败');
              }
            } catch (pollError) {
              console.error('轮询优化结果失败:', pollError);
              alert('轮询优化结果失败：' + (pollError as Error).message);
              isOptimizing.value = false;
            }
          };
          pollOptimizeResult();
  
        } catch (error: any) {
          console.error('大模型优化失败:', error);
          alert('优化请求失败：' + (error.message || '请检查后端服务'));
          isOptimizing.value = false;
        }
      };
  
      // 保存优化结果（保存三个模型的内容）
      const saveOptimizeResult = () => {
        const saveData = {
          originalData: originalData.value,
          optimizedContent: optimizedContent.value,
          optimizeResults: optimizeResults.value,
          saveTime: new Date().toISOString()
        };
        sessionStorage.setItem('crossCultureOptimizeData', JSON.stringify(saveData));
        alert('三个模型的优化结果已保存到本地！');
      };

      // 发布勾选的文案（适配现有publishAPI.createPublishTask）
      const publishSelectedContent = async () => {
        if (!selectedAccountId.value) {
          alert('请选择要发布的Twitter账号');
          return;
        }

        // 收集勾选的文案
        const selectedContents = [];
        if (checkedModels.value.deepseek && optimizedContent.value.deepseek.trim()) {
          selectedContents.push({
            model: 'deepseek',
            content: optimizedContent.value.deepseek.trim(),
            target_culture: originalData.value.formData.targetCulture,
            account_id: selectedAccountId.value
          });
        }
        if (checkedModels.value.kimi && optimizedContent.value.kimi.trim()) {
          selectedContents.push({
            model: 'kimi',
            content: optimizedContent.value.kimi.trim(),
            target_culture: originalData.value.formData.targetCulture,
            account_id: selectedAccountId.value
          });
        }
        if (checkedModels.value.qwen && optimizedContent.value.qwen.trim()) {
          selectedContents.push({
            model: 'qwen',
            content: optimizedContent.value.qwen.trim(),
            target_culture: originalData.value.formData.targetCulture,
            account_id: selectedAccountId.value
          });
        }

        if (selectedContents.length === 0) {
          alert('请勾选要发布的文案');
          return;
        }

        isPublishing.value = true;
        try {
          // 适配现有API：逐个发布（因为publishAPI.createPublishTask是单条发布）
          let successCount = 0;
          for (const content of selectedContents) {
            try {
              const res = await publishAPI.createPublishTask(content);
              if (res.data.code === 200) {
                successCount++;
              }
            } catch (e) {
              console.error(`发布${content.model}文案失败:`, e);
            }
          }

          alert(`发布完成！共${selectedContents.length}条文案，成功${successCount}条，失败${selectedContents.length - successCount}条`);
          // 发布成功后重置勾选
          checkedModels.value = { deepseek: false, kimi: false, qwen: false };
        } catch (e: any) {
          console.error('发布失败:', e);
          alert('发布失败：' + (e.message || '网络异常'));
        } finally {
          isPublishing.value = false;
        }
      };

      // 重置选择（取消所有勾选）
      const resetSelection = () => {
        checkedModels.value = { deepseek: false, kimi: false, qwen: false };
      };
  
      // 返回评估页面
      const goBackToEvaluation = () => {
        router.push('/ContentEvaluationSystem');
      };
  
      return {
        originalData,
        optimizedContent,
        checkedModels,
        accounts,
        selectedAccountId,
        isOptimizing,
        isPublishing,
        optimizeResults,
        primaryIndicators,
        hasOptimizedContent,
        hasSelectedContent,
        callOptimizeModel,
        saveOptimizeResult,
        publishSelectedContent,
        resetSelection,
        goBackToEvaluation
      };
    }
  });
</script>

<style scoped>
.content-optimization-system {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* 调整主网格布局 */
.main-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

/* 卡片样式优化 */
.card {
  transition: box-shadow 0.2s ease-in-out;
  height: 100%;
}

.card:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
}

/* 模型卡片样式（新增flex布局适配选择框） */
.model-card {
  transition: border-color 0.2s ease;
}

.model-card:focus-within {
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

/* 发布区域样式 */
.publish-section {
  margin-top: 1rem;
}

.publish-form .button-group {
  display: flex;
  gap: 1rem;
}

/* 预览网格 */
.preview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

/* 按钮行布局 */
.button-row {
  display: flex;
  gap: 1rem;
}

/* 响应式适配 */
@media (max-width: 1024px) {
  .preview-grid {
    grid-template-columns: 1fr;
  }

  .button-row,
  .publish-form .button-group {
    flex-direction: column;
  }
}

/* 选择框样式优化 */
input[type="checkbox"] {
  cursor: pointer;
  transition: all 0.2s ease;
}

input[type="checkbox"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>