<template>
  <div class="container mx-auto p-6 bg-gray-50 min-h-screen">
    <div class="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      <!-- 页面标题 -->
      <div class="bg-gradient-to-r from-cuc-red-600 to-cuc-red-700 p-6 text-white">
        <h1 class="text-2xl font-bold">评论文本生成</h1>
        <p class="text-cuc-red-100 mt-1">自动生成高质量社交媒体评论</p>
      </div>
      <!-- 空白区域 -->
      <div class="p-10"></div>
      <!-- 步骤指示器 -->
      <div class="mb-8">
        <div class="flex items-center justify-between max-w-3xl mx-auto">
          <div v-for="step in 3" :key="step" class="flex items-center" :class="{ 'flex-1': step < 3 }">
            <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200" :class="currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'">
              {{ step }}
            </div>
            <div class="ml-3 text-sm font-medium">
              <span :class="currentStep >= step ? 'text-blue-600' : 'text-gray-500'">
                {{ ['账号选择', '内容分析', '评论生成'][step - 1] }}
              </span>
            </div>
            <div v-if="step < 3" class="flex-1 h-0.5 ml-4" :class="currentStep > step ? 'bg-blue-600' : 'bg-gray-200'"></div>
          </div>
        </div>
      </div>

      <div class="p-6 space-y-8">
        <!-- 1. 账号选择区域 -->
        <div v-show="currentStep === 1" class="bg-gray-50 p-5 rounded-lg border border-gray-200">
          <h2 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-cuc-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            账号选择
          </h2>
          <div class="space-y-4">
            <div class="flex gap-3">
              <select v-model="selectedAccountId" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cuc-red-500 focus:border-transparent">
                <option value="">-- 选择账号 --</option>
                <option v-for="account in accounts" :key="account.id" :value="account.id">
                  {{ account.username }} - {{ account.followerCount.toLocaleString() }} 粉丝 - 
                  {{ account.focusArea.join(',') }} - {{ account.politicalOrientation }}
                </option>
              </select>
              <button
                @click="loadAccountInfo"
                :disabled="!selectedAccountId"
                class="px-4 py-2 bg-cuc-red-600 text-white rounded-lg hover:bg-cuc-red-700 disabled:bg-gray-400"
              >
                确定
              </button>
            </div>

            <!-- 账号信息展示区域 -->
            <div v-if="selectedAccount" class="mt-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div class="flex items-start gap-6">
                <div class="flex-shrink-0">
                  <img :src="selectedAccount.profileImage" :alt="selectedAccount.username + '的头像'" class="w-20 h-20 rounded-full object-cover border-2 border-gray-200">
                </div>
                <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">账号ID</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.id }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">用户名</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.username }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">状态</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      <span :class="selectedAccount.isActive ? 'text-green-500' : 'text-gray-400'">
                        {{ selectedAccount.isActive ? '活跃' : '未活跃' }}
                      </span>
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">国籍</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.country || '未设置' }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">政治倾向</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.politicalOrientation || '未设置' }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">粉丝数</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.followerCount.toLocaleString() }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">关注数</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.followingCount.toLocaleString() }}
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs text-gray-500">推文数</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ selectedAccount.tweetCount.toLocaleString() }}
                    </div>
                  </div>
                  <div class="space-y-1 md:col-span-2">
                    <label class="text-xs text-gray-500">关注方向</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      <span v-for="(area, index) in selectedAccount.focusArea" :key="index" class="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full mr-1 mb-1">
                        {{ area }}
                      </span>
                    </div>
                  </div>
                  <div class="space-y-1 md:col-span-2">
                    <label class="text-xs text-gray-500">最后同步时间</label>
                    <div class="p-2 bg-gray-50 rounded border border-gray-200">
                      {{ new Date(selectedAccount.lastSyncedAt).toLocaleString() }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-between mt-4">
            <button @click="router.back()" class="px-4 py-2 border border-gray-300 rounded-lg">
              返回上一步
            </button>
            <button @click="nextStep" :disabled="!isStepComplete" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              下一步
            </button>
          </div>
        </div>

        <!-- 2. 内容选择与分析区域 -->
        <div v-show="currentStep === 2" class="bg-gray-50 p-5 rounded-lg border border-gray-200">
          <h2 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-cuc-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            内容分析
          </h2>
          <div class="space-y-4">
            <div class="flex gap-3">
              <select
                v-model="selectedContentId"
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cuc-red-500 focus:border-transparent"
              >
                <option value="">-- 选择内容 --</option>
                <option v-for="item in contentItems" :key="item.id" :value="item.id">{{ item.url }}</option>
              </select>
              <button
                @click="analyzeContent"
                :disabled="!selectedAccountId || !selectedContentId || isLoading"
                class="px-4 py-2 bg-cuc-red-600 text-white rounded-lg hover:bg-cuc-red-700 disabled:bg-gray-400"
              >
                {{ isLoading ? '加载中...' : '确定' }}
              </button>
            </div>
            <!-- 内容信息展示区域 -->
            <div v-if="showAnalysisResult && analysisResult" class="mt-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <h3 class="text-lg font-semibold mb-3">内容详细信息</h3>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">内容ID</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.contentId }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">内容链接</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    <a :href="analysisResult.url" target="_blank" class="text-blue-600 hover:underline break-all">{{ analysisResult.url }}</a>
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">内容作者</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.author }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">内容主题</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.topic }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">情感倾向</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    <span :class="{
                      'px-2 py-1 rounded-full text-xs': true,
                      'bg-green-100 text-green-800': analysisResult.sentiment === 'positive',
                      'bg-red-100 text-red-800': analysisResult.sentiment === 'negative',
                      'bg-gray-100 text-gray-800': analysisResult.sentiment === 'neutral'
                    }">
                      {{ analysisResult.sentiment === 'positive' ? '积极' : analysisResult.sentiment === 'negative' ? '消极' : '中性' }}
                    </span>
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">点赞数</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.engagement.likes.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">评论数</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.engagement.comments.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">转发数</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.engagement.reposts.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">浏览量</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.engagement.views.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">使用账号</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ analysisResult.account?.username || analysisResult.account?.name }} ({{ analysisResult.account?.id }})
                  </div>
                </div>
                <div class="space-y-1 md:col-span-2">
                  <label class="text-xs text-gray-500">内容全文</label>
                  <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 whitespace-pre-wrap min-h-[150px]">
                    {{ analysisResult.fullContent }}
                  </div>
                </div>
              </div>
              
              <div class="mt-4 flex justify-end">
              </div>
            </div>
            
            <!-- 内容展示区域 -->
            <div v-if="selectedContent && !showAnalysisResult" class="mt-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">主题</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200 font-medium">
                    {{ selectedContent.topic }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">情感倾向</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    <span :class="selectedContent.sentiment === 'positive' ? 'text-green-500' : selectedContent.sentiment === 'negative' ? 'text-red-500' : 'text-gray-500'">
                      {{ selectedContent.sentiment === 'positive' ? '积极' : selectedContent.sentiment === 'negative' ? '消极' : '中性' }}
                    </span>
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">发布人</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200">
                    {{ selectedContent.author }}
                  </div>
                </div>
              </div>

              <div class="space-y-2 mb-4">
                <label class="text-sm text-gray-500">原帖内容</label>
                <div class="p-3 bg-gray-50 rounded border border-gray-200 min-h-[80px]">
                  {{ selectedContent.content }}
                </div>
              </div>

              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">点赞量</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200 flex items-center">
                    <svg class="w-4 h-4 mr-1 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
                    </svg>
                    {{ selectedContent.likes.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">评论量</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200 flex items-center">
                    <svg class="w-4 h-4 mr-1 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-4 0h-2v2h2V9z" clip-rule="evenodd"/>
                    </svg>
                    {{ selectedContent.comments.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">转贴量</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200 flex items-center">
                    <svg class="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M7 10V3L1 14h7v7l6-11H7z"/>
                    </svg>
                    {{ selectedContent.reposts.toLocaleString() }}
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-xs text-gray-500">浏览量</label>
                  <div class="p-2 bg-gray-50 rounded border border-gray-200 flex items-center">
                    <svg class="w-4 h-4 mr-1 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
                    </svg>
                    {{ selectedContent.views.toLocaleString() }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-between mt-4">
            <button @click="prevStep" class="px-4 py-2 border border-gray-300 rounded-lg">
              上一步
            </button>
            <button @click="nextStep" :disabled="!isStepComplete" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              下一步
            </button>
          </div>
        </div>

        <!-- 3. 评论生成区域 -->
        <div v-show="currentStep === 3" class="bg-gray-50 p-5 rounded-lg border border-gray-200">
          <h2 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-cuc-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h1m-7 4h18m-10 0v-1m0 1v-3m0 12h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2h14z"/>
            </svg>
            评论生成
          </h2>

          <!-- 账号信息展示区域 -->
          <div v-if="selectedAccount" class="mb-6 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <h3 class="text-md font-medium mb-4">选择的账号信息</h3>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- 头像和基本信息 -->
              <div class="lg:col-span-3 flex flex-col items-center text-center">
                <img :src="selectedAccount.profileImage" :alt="selectedAccount.username + '的头像'" class="w-24 h-24 rounded-full object-cover border-2 border-gray-200 mb-3">
                <h4 class="text-lg font-semibold">{{ selectedAccount.username }}</h4>
                <p class="text-sm text-gray-500 mt-1">账号ID: {{ selectedAccount.id }}</p>
                <div class="mt-3 flex items-center">
                  <span :class="selectedAccount.isActive ? 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800' : 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800'">
                    {{ selectedAccount.isActive ? '活跃' : '未活跃' }}
                  </span>
                </div>
              </div>
              
              <!-- 账号统计信息 -->
              <div class="lg:col-span-5">
                <h5 class="text-sm font-medium text-gray-700 mb-3 border-b border-gray-200 pb-2">账号数据</h5>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <p class="text-xs text-gray-500 mb-1">粉丝数</p>
                    <p class="font-semibold">{{ selectedAccount.followerCount.toLocaleString() }}</p>
                  </div>
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <p class="text-xs text-gray-500 mb-1">关注数</p>
                    <p class="font-semibold">{{ selectedAccount.followingCount.toLocaleString() }}</p>
                  </div>
                  <div class="text-center p-3 bg-gray-50 rounded-lg">
                    <p class="text-xs text-gray-500 mb-1">推文数</p>
                    <p class="font-semibold">{{ selectedAccount.tweetCount.toLocaleString() }}</p>
                  </div>
                </div>
                
                <!-- 账号详情 -->
                <div class="mt-4">
                  <h5 class="text-sm font-medium text-gray-700 mb-3 border-b border-gray-200 pb-2">账号详情</h5>
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-500">国籍</span>
                      <span class="font-medium">{{ selectedAccount.country || '未设置' }}</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-500">政治倾向</span>
                      <span class="font-medium">{{ selectedAccount.politicalOrientation || '未设置' }}</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-sm text-gray-500">最后同步时间</span>
                      <span class="font-medium text-gray-600">{{ new Date(selectedAccount.lastSyncedAt).toLocaleString() }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 关注方向 -->
              <div class="lg:col-span-4">
                <h5 class="text-sm font-medium text-gray-700 mb-3 border-b border-gray-200 pb-2">关注方向</h5>
                <div class="flex flex-wrap gap-2">
                  <span v-for="(area, index) in selectedAccount.focusArea" :key="index" class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                    {{ area }}
                  </span>
                </div>
                
                <!-- 账号描述或其他信息 -->
                <div v-if="selectedAccount.bio" class="mt-4">
                  <h5 class="text-sm font-medium text-gray-700 mb-2">个人简介</h5>
                  <p class="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {{ selectedAccount.bio }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <!-- 多语言评论设置 -->
            <div class="p-4 bg-white rounded-lg border border-gray-200">
              <h3 class="text-md font-medium mb-3">多语言评论设置</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">英文评论数量</span>
                  <span class="font-medium">1条</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">菲律宾语评论数量</span>
                  <span class="font-medium">1条</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">中文评论数量</span>
                  <span class="font-medium">1条</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">越南语评论数量</span>
                  <span class="font-medium">1条</span>
                </div>
                <div class="flex items-center justify-between md:col-span-2">
                  <span class="text-sm font-medium text-gray-700">总计</span>
                  <span class="font-bold text-cuc-red-600">4条</span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                @click="prevStep"
                class="py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-all duration-300"
              >
                返回上一步
              </button>
              <button
                @click="generateMultiLanguageComments"
                :disabled="!selectedAccount || !selectedContent || isGenerating"
                class="py-3 bg-gradient-to-r from-cuc-red-600 to-cuc-red-700 text-white rounded-lg hover:shadow-lg disabled:bg-gray-400 transition-all duration-300"
              >
                {{ isGenerating ? '生成中... 请稍候' : '开始生成' }}
              </button>
            </div>

            <!-- 生成结果展示区域 -->
            <div v-if="generateComments.length > 0" class="mt-6 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <label class="block text-sm text-gray-500 mb-2">生成的评论内容 ({{ generateComments.length }}条)</label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div v-for="(comments, language) in groupedComments" :key="language" class="bg-gray-50 p-3 rounded-lg">
                  <h4 class="text-xs font-medium text-gray-500 mb-2">{{ 
                    language === 'en' ? '英文评论' : 
                    language === 'zh' ? '中文评论' : 
                    language === 'tl' ? '菲律宾语评论' : 
                    language === 'vn' ? '越南语评论' : 
                    '其他语言评论' 
                  }} ({{ comments.length }}条)</h4>
                  <div class="space-y-2 max-h-[300px] overflow-y-auto">
                    <div v-for="(comment, index) in comments" :key="index" class="text-sm p-2 bg-white rounded border border-gray-100">
                      {{ comment }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-4 flex flex-col md:flex-row justify-between gap-4">
                <button @click="prevStep" class="px-4 py-2 border border-gray-300 rounded-lg">
                  返回上一步
                </button>
                <div class="flex flex-col sm:flex-row gap-2">
                  <!-- 语言选择下拉框 -->
                  <div class="flex items-center">
                    <label for="language-select" class="text-sm text-gray-600 mr-2">选择发布语言:</label>
                    <select
                      id="language-select"
                      v-model="selectedLanguage"
                      class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cuc-red-500 focus:border-transparent"
                    >
                      <option value="all">全部语言</option>
                    <option value="en">英文</option>
                    <option value="zh">中文</option>
                    <option value="tl">菲律宾语</option>
                    <option value="vn">越南语</option>
                    </select>
                  </div>
                  
                  <button
                    @click="publishComments"
                    :disabled="!selectedLanguage || isPublishing"
                    class="px-4 py-2 bg-cuc-red-600 text-white rounded-lg hover:bg-cuc-red-700 disabled:bg-gray-400"
                  >
                    {{ isPublishing ? '发布中...' : '发布评论' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { getAccountById, getAllAccounts } from '../utils/accountStorage';
import { useContentStore } from '../stores/content';
import { useSocialMediaStore } from '../stores/socialMedia';

// 步骤控制
const currentStep = ref(1);
const router = useRouter();
const contentStore = useContentStore();
const socialMediaStore = useSocialMediaStore();

// 账号相关状态
const accounts = ref<any[]>([]);
const selectedAccountId = ref('');
const selectedAccount = ref<any>(null);

// 内容相关状态
const contentItems = ref<any[]>([]);
const selectedContentId = ref('');
const selectedContent = ref<any>(null);
const isLoading = ref(false);
const analysisResult = ref<any>(null);
const showAnalysisResult = ref<boolean>(false);

// 生成相关状态
const isGenerating = ref(false);
const isPublishing = ref(false);
const generateComments = ref<any[]>([]);
const selectedLanguage = ref('all');

// 加载所有账号数据
const loadAccounts = async () => {
  try {
    accounts.value = await getAllAccounts();
  } catch (error) {
    console.error('加载账号失败:', error);
  }
};

// 加载选择的账号信息
const loadAccountInfo = async () => {
  if (!selectedAccountId.value) return;
  
  try {
    const account = await getAccountById(selectedAccountId.value);
    selectedAccount.value = account;
  } catch (error) {
    console.error('加载账号信息失败:', error);
  }
};

// 加载内容列表
const loadContentItems = async () => {
  try {
    // 使用contentStore中正确的方法fetchContents获取内容数据
    await contentStore.fetchContents();
    // 使用getContentUrls方法获取内容URL列表
    contentItems.value = contentStore.getContentUrls();
  } catch (error) {
    console.error('加载内容列表失败:', error);
  }
};

// 内容分析功能（简化为直接展示内容信息）
const analyzeContent = async () => {
  if (!selectedAccountId.value || !selectedContentId.value) {
    alert('请先选择账号和内容');
    return;
  }
  
  isLoading.value = true;
  try {
    // 从contentStore.contents中查找选中的内容数据
    const content = contentStore.contents.find(item => item.id === selectedContentId.value);
    if (content) {
      selectedContent.value = content;
      
      // 直接设置分析结果为内容的完整信息，不进行额外分析
      analysisResult.value = {
        contentId: content.id,
        contentTitle: content.url,
        fullContent: content.content,
        url: content.url,
        author: content.author,
        topic: content.topic,
        sentiment: content.sentiment,
        engagement: {
          likes: content.likes,
          comments: content.comments,
          reposts: content.reposts,
          views: content.views
        },
        account: selectedAccount.value,
        createdAt: new Date().toISOString()
      };
      
      // 显示内容信息
      showAnalysisResult.value = true;
    }
  } catch (error) {
    console.error('加载内容信息失败:', error);
    alert('加载内容信息失败，请重试');
  } finally {
    isLoading.value = false;
  }
};

// 生成多语言评论
const generateMultiLanguageComments = async () => {
  if (!selectedAccount.value || !selectedContent.value) return;
  
  isGenerating.value = true;
  try {
    console.log('开始调用大模型生成多语言评论');
    console.log('当前选中账号信息:', selectedAccount.value);
    
    // 调用socialMedia store中的批量生成评论功能，传入账号信息
    const topic = analysisResult.value?.topic || 'general'; // 修正属性名，使用正确的topic属性
    console.log('[评论生成] 使用的主题:', topic);
    const comments = await socialMediaStore.generateAndSaveMultiLanguageComments(
      selectedContent.value.content,
      topic,
      selectedAccount.value // 传递账号信息
    );
    
    // 处理生成的评论，添加id并调整格式
    generateComments.value = comments.map((comment, index) => ({
      id: index + 1,
      content: comment.text,
      language: comment.language
    }));
    
    console.log('成功生成多语言评论:', generateComments.value);
  } catch (error) {
    console.error('生成评论失败:', error);
    // 显示错误信息给用户
    alert('评论生成失败: ' + (error instanceof Error ? error.message : '未知错误'));
  } finally {
    isGenerating.value = false;
  }
};

// 发布评论
const publishComments = async () => {
  if (!selectedLanguage.value) return;
  
  isPublishing.value = true;
  try {
    // 模拟发布操作
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 显示成功消息并跳转到成功页面
    alert('评论发布成功！');
    router.push('/comment-success');
  } catch (error) {
    console.error('发布评论失败:', error);
  } finally {
    isPublishing.value = false;
  }
};

// 按语言分组评论
const groupedComments = computed(() => {
  const groups: Record<string, string[]> = {
    en: [],
    zh: [],
    tl: [], // 使用'tl'键与socialMedia store保持一致
    vn: []
  };
  
  generateComments.value.forEach(comment => {
    groups[comment.language]?.push(comment.content);
  });
  
  return groups;
});

// 检查当前步骤是否完成
const isStepComplete = computed(() => {
  if (currentStep.value === 1) {
    return !!selectedAccount.value;
  } else if (currentStep.value === 2) {
    return !!selectedContent.value;
  }
  return true;
});

// 下一步
const nextStep = () => {
  if (currentStep.value < 3 && isStepComplete.value) {
    currentStep.value++;
  }
};

// 上一步
const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

// 页面初始化
onMounted(async () => {
  // 初始化时加载账号列表和内容列表
  await loadAccounts();
  await loadContentItems();
});


</script>

<style scoped>
.container {
  font-family: 'Inter', 'system-ui', -apple-system, sans-serif;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>