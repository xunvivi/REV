<template>
  <div class="content-evaluation-system max-w-7xl mx-auto p-6 font-sans">
    <!-- 页面头部 -->
    <div class="header text-center mb-8">
      <h1 class="text-4xl font-bold text-gray-800">社交媒体跨文化传播力评估系统</h1>
      <p class="text-lg text-gray-500">基于大模型的跨文化内容评估平台</p>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-grid mb-8">
      <!-- 左侧：输入和配置区域（含新指标输入） -->
      <div class="input-section">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">📝 内容与数据输入</h3>
          </div>
          <div class="card-body p-6">
            <!-- 1. 原始内容输入 -->
            <div class="form-group mb-5">
              <label class="block mb-2 font-medium text-gray-700">待评估内容</label>
              <textarea 
                v-model="formData.content"
                placeholder="请输入要评估的社交媒体内容（如帖子文案）..."
                class="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500"
                rows="4"
              ></textarea>
            </div>

            <!-- 2. 曝光度基础数据输入（新指标） -->
            <div class="form-group mb-5">
              <label class="block mb-2 font-medium text-gray-700">曝光度基础数据</label>
              <div class="exposure-data-grid">
                <div class="input-item">
                  <label class="text-sm text-gray-600">阅读量</label>
                  <input 
                    v-model.number="formData.readCount"
                    type="number"
                    min="0"
                    placeholder="如：1200"
                    class="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                </div>
                <div class="input-item">
                  <label class="text-sm text-gray-600">点赞量</label>
                  <input 
                    v-model.number="formData.likeCount"
                    type="number"
                    min="0"
                    placeholder="如：280"
                    class="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                </div>
                <div class="input-item">
                  <label class="text-sm text-gray-600">评论量</label>
                  <input 
                    v-model.number="formData.commentCount"
                    type="number"
                    min="0"
                    placeholder="如：150"
                    class="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                </div>
                <div class="input-item">
                  <label class="text-sm text-gray-600">分享量</label>
                  <input 
                    v-model.number="formData.shareCount"
                    type="number"
                    min="0"
                    placeholder="如：90"
                    class="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                </div>
              </div>
            </div>

            <!-- 3. 跨文化配置项 -->
            <div class="form-row grid-cols-2 mb-5">
              <div class="form-group">
                <label class="block mb-2 font-medium text-gray-700">目标国家/文化圈</label>
                <select v-model="formData.targetCulture" class="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">选择目标文化</option>
                  <option value="china">🇨🇳 中国（集体主义）</option>
                  <option value="usa">🇺🇸 美国（个人主义）</option>
                  <option value="philippines">🇵🇭 菲律宾（家庭导向）</option>
                </select>
              </div>
              <div class="form-group">
                <label class="block mb-2 font-medium text-gray-700">内容类型</label>
                <select v-model="formData.contentType" class="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">选择内容类型</option>
                  <option value="post">原创帖子</option>
                  <option value="comment">评论回复</option>
                  <option value="retweet">转发内容</option>
                </select>
              </div>
            </div>

            <div class="form-row grid-cols-2 mb-5">
              <div class="form-group">
                <label class="block mb-2 font-medium text-gray-700">内容主题</label>
                <select v-model="formData.theme" class="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">选择主题</option>
                  <option value="tech">科技</option>
                  <option value="life">生活</option>
                  <option value="culture">文化</option>
                  <option value="politics">政治</option>
                </select>
              </div>
              <div class="form-group">
                <label class="block mb-2 font-medium text-gray-700">内容语言</label>
                <select v-model="formData.language" class="w-full p-4 border-2 border-gray-200 rounded-lg text-gray-800 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">选择语言</option>
                  <option value="zh">中文</option>
                  <option value="en">English</option>
                  <option value="hi">Filipino</option>
                </select>
              </div>
            </div>

            <!-- 操作按钮行：调整样式，去掉flex-1，改用固定内边距 -->
            <div class="button-group mt-6 flex flex-wrap gap-3 items-center justify-center">
              <button 
                @click="callModelEvaluation" 
                :disabled="isEvaluating || !canEvaluate"
                class="px-6 py-3 min-w-[140px] bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                <span v-if="isEvaluating">🔄 评估中...</span>
                <span v-else>启动跨文化评估</span>
              </button>
              <!-- 前往优化按钮 -->
              <button 
                @click="goToOptimizePage" 
                :disabled="!evaluationResults"
                class="px-6 py-3 min-w-[140px] bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                🚀 前往优化
              </button>
              <!-- 立即发布按钮 -->
              <button 
                @click="publishContent" 
                :disabled="isPublishing || !evaluationResults"
                class="px-6 py-3 min-w-[140px] bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                <span v-if="isPublishing">📤 发布中...</span>
                <span v-else>📤 立即发布</span>
              </button>
              <!-- 重置按钮 -->
              <button 
                @click="resetForm" 
                class="px-6 py-3 min-w-[140px] bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                ↺ 重置表单
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：评估结果概览（新指标体系） -->
      <div class="results-section">
        <div class="card bg-white rounded-xl shadow-md border border-gray-200">
          <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <h3 class="text-xl font-semibold text-gray-800">📊 跨文化传播力概览</h3>
          </div>
          <div class="card-body p-6">
            <div v-if="!evaluationResults" class="empty-state text-center text-gray-500 py-10">
              <p>请完成内容/数据输入并启动评估</p>
            </div>
            <div v-else class="results-overview">
              <!-- 综合得分 -->
              <div class="overall-score text-center mb-6">
                <div class="score-value text-5xl font-bold text-blue-500">{{ evaluationResults.overallScore }}</div>
                <div class="score-label text-sm text-gray-500">跨文化传播综合得分（满分100）</div>
              </div>

              <!-- 一级指标得分 -->
              <div class="primary-indicators mb-6">
                <div class="indicator-item mb-4" v-for="(item, key) in primaryIndicators" :key="key">
                  <div class="flex justify-between items-center mb-1">
                    <span class="font-medium text-gray-700">{{ item.label }}</span>
                    <span class="text-blue-500 font-bold">{{ evaluationResults[key] }}分</span>
                  </div>
                  <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-blue-500 transition-all" 
                      :style="{ width: (evaluationResults[key]/100)*100 + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 详细评估结果（新指标体系） -->
    <div v-if="evaluationResults" class="detailed-results grid gap-6">
      <!-- 1. 美誉度分析 -->
      <div class="card bg-white rounded-xl shadow-md border border-gray-200">
        <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
          <h3 class="text-xl font-semibold text-gray-800">❤️ 美誉度：情感分析结果</h3>
        </div>
        <div class="card-body p-6">
          <div class="emotion-analysis">
            <p class="mb-4">内容情感倾向：<span class="font-medium text-green-600">{{ evaluationResults.reputationDetails.emotionTendency }}</span></p>
            <p class="mb-4">正面情感占比：<span class="font-medium">{{ evaluationResults.reputationDetails.positiveRatio }}%</span></p>
            <p>情感关键词：<span class="text-blue-500">{{ evaluationResults.reputationDetails.emotionKeywords.join('、') }}</span></p>
          </div>
        </div>
      </div>

      <!-- 2. 价值观契合度分析 -->
      <div class="card bg-white rounded-xl shadow-md border border-gray-200">
        <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
          <h3 class="text-xl font-semibold text-gray-800">🤝 价值观契合度：目标文化匹配度</h3>
        </div>
        <div class="card-body p-6">
          <div class="value-fit-grid">
            <div class="value-item" v-for="(item, key) in evaluationResults.valueFitDetails" :key="key">
              <div class="value-label font-medium">{{ item.label }}</div>
              <div class="value-score text-blue-500 mt-1">{{ item.score }}分</div>
              <div class="value-desc text-sm text-gray-600 mt-1">{{ item.desc }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. 大模型优化建议 -->
      <div class="card bg-white rounded-xl shadow-md border border-gray-200">
        <div class="card-header p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
          <h3 class="text-xl font-semibold text-gray-800">💡 跨文化优化建议</h3>
        </div>
        <div class="card-body p-6">
          <ul class="suggestion-list space-y-3">
            <li class="p-3 bg-blue-50 rounded border-l-4 border-blue-500" v-for="(suggestion, index) in evaluationResults.optimizeSuggestions" :key="index">
              {{ index+1 }}. {{ suggestion }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent, ref, reactive, computed } from 'vue';
  import { useRouter } from 'vue-router'; 
  import { evaluateAPI, publishAPI } from '@/utils/api';
  
  export default defineComponent({
    name: 'CrossCultureEvaluationSystem',
    setup() {
      const router = useRouter(); 
      
      // 表单数据
      const formData = reactive({
        content: '',
        readCount: 0,
        likeCount: 0,
        commentCount: 0,
        shareCount: 0,
        targetCulture: '',
        contentType: '',
        theme: '',
        language: ''
      });
  
      // 状态管理
      const isEvaluating = ref(false);
      const isPublishing = ref(false);
      const evaluationResults = ref<any>(null);
  
      // 一级指标配置
      const primaryIndicators = {
        exposureScore: { label: '曝光度得分' },
        reputationScore: { label: '美誉度得分' },
        valueFitScore: { label: '价值观契合度得分' }
      };
  
      // 评估前置条件
      const canEvaluate = computed(() => 
        formData.content.trim() &&
        formData.readCount > 0 &&
        formData.likeCount >= 0 &&
        formData.targetCulture &&
        formData.contentType &&
        formData.language
      );
  
      // 调用评估接口
      const callModelEvaluation = async () => {
        if (!canEvaluate.value) {
          alert('请完成必填项：内容+阅读量+目标文化+内容类型+语言');
          return;
        }
  
        isEvaluating.value = true;
        evaluationResults.value = null;
  
        try {
          const taskRes = await evaluateAPI.createEvaluateTask({
            content: formData.content,
            readCount: formData.readCount,
            likeCount: formData.likeCount,
            commentCount: formData.commentCount,
            shareCount: formData.shareCount,
            targetCulture: formData.targetCulture,
            contentType: formData.contentType,
            theme: formData.theme,
            language: formData.language,
            llmType: 'ollama'
          });
  
          if (taskRes.data.code !== 200) {
            throw new Error(taskRes.data.msg || '提交评估任务失败');
          }
          // 后端返回的评估任务ID
          const taskId = taskRes.data.data.task_id;
  
          const pollResult = async () => {
            const resultRes = await evaluateAPI.getEvaluateResult(taskId);
            if (resultRes.data.code === 200) {
              const result = resultRes.data.data;
              if (result.status === 1) {
                evaluationResults.value = {
                  // ✅ 关键修复：新增taskId字段，传递给优化/发布功能
                  taskId: taskId,
                  overallScore: result.overall_score,
                  exposureScore: result.exposure_score,
                  reputationScore: result.reputation_score,
                  valueFitScore: result.value_fit_score,
                  exposureDetails: { ...formData },
                  reputationDetails: result.evaluation_result?.reputationDetails || {
                    emotionTendency: '未知',
                    positiveRatio: 0,
                    emotionKeywords: []
                  },
                  valueFitDetails: result.evaluation_result?.valueFitDetails || {
                    collectivism: { label: '集体主义匹配度', score: 0, desc: '' },
                    familyOrientation: { label: '家庭导向匹配度', score: 0, desc: '' },
                    powerDistance: { label: '权力距离尊重', score: 0, desc: '' }
                  },
                  optimizeSuggestions: result.evaluation_result?.optimizeSuggestions || []
                };
                isEvaluating.value = false;
              } else if (result.status === 2) {
                throw new Error('评估失败：' + (result.error_msg || '大模型处理异常'));
              } else {
                setTimeout(pollResult, 1000);
              }
            }
          };
          pollResult();
  
        } catch (error: any) {
          console.error('评估失败:', error);
          alert('评估请求失败：' + error.message);
          isEvaluating.value = false;
        }
      };
  
      // 重置表单
      const resetForm = () => {
        Object.keys(formData).forEach(key => {
          formData[key as keyof typeof formData] = key.includes('Count') ? 0 : '';
        });
        evaluationResults.value = null;
      };
  
      // 前往优化页面
      const goToOptimizePage = () => {
        if (!evaluationResults.value) return;
        
        // 保存评估数据（包含taskId）到sessionStorage
        const evaluationData = {
          formData: { ...formData },
          evaluationResults: { ...evaluationResults.value }
        };
        sessionStorage.setItem('crossCultureEvaluationData', JSON.stringify(evaluationData));
        
        // 跳转到优化页面
        router.push('/content-evaluation');
      };
  
      // 发布内容
      const publishContent = async () => {
        if (!evaluationResults.value) {
          alert('请先完成内容评估！');
          return;
        }
        // ✅ 现在taskId存在，发布功能也能正常使用
        if (!evaluationResults.value.taskId) {
          alert('未获取到评估任务ID，无法发布！');
          return;
        }
        isPublishing.value = true;
        try {
          const twitterAccountId = 1; 
          const publishRes = await publishAPI.createPublishTask({
            evaluate_task_id: evaluationResults.value.taskId,
            twitter_account_id: twitterAccountId,
            publish_content: formData.content
          });
  
          if (publishRes.data.code === 200) {
            alert(`✅ 发布任务提交成功！\n任务ID：${publishRes.data.data.task_id}`);
          }
        } catch (error: any) {
          console.error('发布失败:', error);
          alert('发布失败：' + error.message);
        } finally {
          isPublishing.value = false;
        }
      };
  
      return {
        formData,
        isEvaluating,
        isPublishing,
        evaluationResults,
        primaryIndicators,
        canEvaluate,
        callModelEvaluation,
        resetForm,
        goToOptimizePage,
        publishContent
      };
    }
  });
</script>
  
  <style scoped>
  /* 你的样式部分完全不变 */
  .content-evaluation-system {
    max-width: 1400px;
    margin: 0 auto;
    padding: 24px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }
  
  .main-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .exposure-data-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }
  
  .grid-cols-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }
  
  .button-group {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
    justify-content: center;
    margin-top: 1.5rem;
  }
  
  .value-fit-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
  
  .value-item {
    padding: 1rem;
    background-color: #f8f9fa;
    border-radius: 0.5rem;
    text-align: center;
  }
  
  .card {
    transition: box-shadow 0.2s ease-in-out;
  }
  
  .card:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
  }
  
  @media (max-width: 1024px) {
    .main-grid {
      grid-template-columns: 1fr !important;
    }
  
    .exposure-data-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  
    .grid-cols-2 {
      grid-template-columns: 1fr;
    }
  
    .value-fit-grid {
      grid-template-columns: 1fr;
    }
  
    .button-group {
      flex-direction: column;
      width: 100%;
      gap: 0.5rem;
    }
  
    .button-group button {
      width: 100%;
      min-width: unset !important;
    }
  }
  </style>