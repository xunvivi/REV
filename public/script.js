
// Ollama服务地址
let OLLAMA_URL = 'http://localhost:11434';

// 全局变量
let userData = [];
let selectedUser = null;
let analysisChart = null;
let knowledgeGraph = null;
let ollamaConnected = false;

// 更新Ollama服务地址
function updateOllamaUrl() {
    const newUrl = document.getElementById('ollamaUrl').value;
    if (newUrl && newUrl.startsWith('http')) {
        OLLAMA_URL = newUrl;
        alert(`Ollama服务地址已更新为: ${OLLAMA_URL}`);
        checkOllamaStatus();
    } else {
        alert('请输入有效的URL地址（以http://或https://开头）');
    }
}

// 标签页切换
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById(tabId).classList.add('active');

    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        if (tab.onclick && tab.onclick.toString().includes(tabId)) {
            tab.classList.add('active');
        }
    });
}

// 检查Ollama服务状态
async function checkOllamaStatus() {
    const connectBtn = document.getElementById('connectBtn');
    const connectSpinner = document.getElementById('connectSpinner');
    const connectText = document.getElementById('connectText');
    const apiStatus = document.getElementById('apiStatus');

    connectSpinner.style.display = 'inline-block';
    connectText.textContent = '连接中...';
    connectBtn.disabled = true;

    try {
        const response = await fetch(`${OLLAMA_URL}/api/tags`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 5000
        });

        if (response.ok) {
            const result = await response.json();
            apiStatus.className = 'api-status status-connected';
            apiStatus.innerHTML = '<div class="status-dot"></div><span>Ollama服务已连接</span>';
            ollamaConnected = true;
            alert('Ollama服务连接成功！');
        } else {
            throw new Error(`HTTP错误: ${response.status}`);
        }
    } catch (error) {
        console.error('连接失败:', error);
        apiStatus.className = 'api-status status-disconnected';
        apiStatus.innerHTML = '<div class="status-dot"></div><span>Ollama服务连接失败</span>';
        ollamaConnected = false;
    } finally {
        connectSpinner.style.display = 'none';
        connectText.textContent = '连接Ollama服务';
        connectBtn.disabled = false;
    }
}

// 调用Ollama API生成内容
async function callOllama(prompt, systemPrompt = "") {
    if (!ollamaConnected) {
        throw new Error('Ollama服务未连接');
    }

    try {
        const model = document.getElementById('ollamaModel').value;

        const requestBody = {
            model: model,
            prompt: prompt,
            stream: false
        };

        if (systemPrompt) {
            requestBody.system = systemPrompt;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);

        const response = await fetch(`${OLLAMA_URL}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Ollama API错误: ${response.status}`);
        }

        const result = await response.json();
        return result.response;
    } catch (error) {
        console.error('调用Ollama失败:', error);
        throw error;
    }
}

// 模拟数据生成函数
function generateMockData(eventType = "predictedEvent") {
    const user = selectedUser;

    if (!user) {
        return "无用户数据";
    }

    if (eventType === "predictedEvent") {
        const events = [
            "南海中国船只与外国渔船发生碰撞事件",
            "中国海警在南海正常巡逻遭遇外国军舰挑衅",
            "南海资源开发引发国际争议",
            "中国在南海岛礁建设遭遇不实指控",
            "南海航行自由问题引发外交争议"
        ];
        return events[Math.floor(Math.random() * events.length)];
    }

    if (eventType === "predictedTweet") {
        const attitude = user.attitude || 'neutral';
        const event = document.getElementById('predictedEvent')?.textContent?.replace('生成的事件:', '')?.trim() || "南海发生争议事件";

        if (attitude === 'opposition') {
            const oppositionTweets = [
                `关于${event}，我认为需要更多的透明度和国际监督。`,
                `${event}再次凸显了问题的复杂性，各方应该保持克制。`,
                `对于${event}，我担心这可能影响地区的稳定。`,
                `${event}显示了该地区持续存在的紧张局势。`
            ];
            return oppositionTweets[Math.floor(Math.random() * oppositionTweets.length)];
        } else if (attitude === 'neutral') {
            const neutralTweets = [
                `关于${event}，我认为各方应该通过对话解决问题。`,
                `${event}是一个需要谨慎处理的情况，希望和平解决。`,
                `对于${event}，我关注事态的进一步发展。`,
                `${event}需要各方的理性和克制。`
            ];
            return neutralTweets[Math.floor(Math.random() * neutralTweets.length)];
        } else {
            const supportTweets = [
                `关于${event}，我相信相关方面会妥善处理。`,
                `${event}显示了该地区的重要性，需要合作解决。`,
                `对于${event}，我期待看到建设性的解决方案。`,
                `${event}再次证明了该地区的战略重要性。`
            ];
            return supportTweets[Math.floor(Math.random() * supportTweets.length)];
        }
    }

    if (eventType === "diplomaticResponse") {
        const event = document.getElementById('predictedEvent')?.textContent?.replace('生成的事件:', '')?.trim() || "南海发生争议事件";

        const responses = [
            `中国外交部发言人表示：关于${event}，中国政府始终坚持通过和平对话解决争端，维护地区和平稳定。中国在南海的主权和海洋权益有充分的历史和法理依据。我们敦促有关方面客观、公正看待事实，不要被不实信息误导。`,
            `中国外交部回应${event}：中国政府一贯秉持和平发展的理念，致力于通过友好协商解决南海问题。我们呼吁各方保持克制，避免采取可能加剧紧张的行动。中国愿与国际社会一道，共同维护南海的和平稳定。`,
            `针对${event}，中国外交部强调：中国在南海的活动完全是在自己主权范围内的正当行为。我们坚决反对任何无端指责和污名化中国的企图。中国将继续坚定不移地维护国家主权和海洋权益。`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    if (eventType === "mediaResponse") {
        const event = document.getElementById('predictedEvent')?.textContent?.replace('生成的事件:', '')?.trim() || "南海发生争议事件";

        const responses = [
            `【权威发布】关于${event}，事实真相是：中国始终是南海和平稳定的坚定维护者。任何不实指控都是对中国主权的不尊重。我们呼吁国际社会客观理性看待南海问题。`,
            `【事实澄清】针对${event}的不实信息，我们必须指出：中国在南海的行动完全合法合规。某些势力的炒作只会破坏地区稳定。中国将继续依法维护自身合法权益。`,
            `【专家解读】${event}再次表明维护南海和平稳定的重要性。中国始终坚持通过对话协商解决争议，这一立场明确且一贯。任何试图抹黑中国的行为都不会得逞。`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    return "模拟数据生成失败";
}

// 生成模拟知识图谱数据
function generateMockKnowledgeGraph() {
    const user = selectedUser;
    const influenceScore = calculateInfluenceScore();

    return {
        nodes: [
            { id: 1, label: user.identity || "用户", group: "user", title: user.identity },
            { id: 2, label: user.professionalCategory || "职业", group: "attribute", title: user.professionalCategory },
            { id: 3, label: user.attitude || "态度", group: "attribute", title: user.attitude },
            { id: 4, label: user.language || "语言", group: "attribute", title: user.language },
            { id: 5, label: "影响力", group: "metric", title: `得分: ${influenceScore}` },
            { id: 6, label: "风险等级", group: "risk", title: influenceScore >= 70 ? "高风险" : influenceScore >= 40 ? "中风险" : "低风险" },
            { id: 7, label: "南海议题", group: "topic", title: "模拟事件相关" },
            { id: 8, label: "应对策略", group: "strategy", title: "外交与媒体响应" },
            { id: 9, label: "粉丝基数", group: "metric", title: `粉丝数: ${user.followers}` },
            { id: 10, label: "互动率", group: "metric", title: `互动数据: ${user.likes + user.comment + user.forward}` }
        ],
        edges: [
            { from: 1, to: 2, label: "职业" },
            { from: 1, to: 3, label: "态度" },
            { from: 1, to: 4, label: "语言" },
            { from: 1, to: 5, label: "影响力" },
            { from: 1, to: 9, label: "拥有" },
            { from: 1, to: 10, label: "产生" },
            { from: 5, to: 6, label: "决定" },
            { from: 3, to: 7, label: "涉及" },
            { from: 6, to: 8, label: "需要" },
            { from: 9, to: 5, label: "贡献" },
            { from: 10, to: 5, label: "影响" }
        ]
    };
}

// 显示模拟数据通知
function showMockDataNotification() {
    const notification = document.createElement('div');
    notification.className = 'mock-notification';
    notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
        <span>⚠️</span>
        <span>Ollama服务未连接，已使用模拟数据展示分析结果</span>
    </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// 加载示例数据
function loadSampleData() {
    userData = [
        {
            id: 1,
            professionalCategory: "media personality",
            introduction: "知名媒体人，专注于国际关系报道",
            tweets: "南海局势复杂，各方应保持克制。中国在南海的主权主张有充分历史依据。",
            attitude: "neutral",
            identity: "记者",
            style: "客观中立",
            followers: 50000,
            following: 300,
            xDescribe: "国际关系观察者",
            register: "2018-03-15",
            language: "en",
            forward: 120,
            comment: 45,
            likes: 350,
            views: 15000
        },
        {
            id: 2,
            professionalCategory: "Journalist",
            introduction: "政治记者，关注中国外交政策",
            tweets: "中国在南海的行动是为了维护主权和航行安全。国际社会应理解中国的立场。",
            attitude: "neutral",
            identity: "政治记者",
            style: "分析性",
            followers: 80000,
            following: 500,
            xDescribe: "政治分析专家",
            register: "2017-08-22",
            language: "en",
            forward: 200,
            comment: 80,
            likes: 600,
            views: 25000
        },
        {
            id: 3,
            professionalCategory: "personal",
            introduction: "关注国际政治的普通人",
            tweets: "对中国在南海的行动表示担忧，认为可能影响地区稳定。",
            attitude: "opposition",
            identity: "普通用户",
            style: "情绪化",
            followers: 1000,
            following: 200,
            xDescribe: "国际政治爱好者",
            register: "2020-01-10",
            language: "en",
            forward: 5,
            comment: 3,
            likes: 20,
            views: 500
        }
    ];

    updateDataPreview();
    updateUserSelect();
    alert('示例数据加载成功！');
}

// 更新数据预览
function updateDataPreview() {
    const preview = document.getElementById('dataPreview');

    if (userData.length === 0) {
        preview.innerHTML = '<p>暂无数据</p>';
        return;
    }

    let html = `
    <table class="data-table">
        <thead>
            <tr>
                <th>ID</th>
                <th>职业类别</th>
                <th>态度</th>
                <th>语言</th>
                <th>粉丝数</th>
                <th>操作</th>
            </tr>
        </thead>
        <tbody>
            `;

    userData.forEach(user => {
        html += `
                    <tr onclick="selectUser(${user.id})">
                        <td>${user.id}</td>
                        <td>${user.professionalCategory}</td>
                        <td>${user.attitude}</td>
                        <td>${user.language}</td>
                        <td>${user.followers.toLocaleString()}</td>
                        <td><button onclick="event.stopPropagation(); selectUser(${user.id})">选择</button></td>
                    </tr>
                `;
    });

    html += '</tbody></table>';
    preview.innerHTML = html;
}

// 更新用户选择下拉框
function updateUserSelect() {
    const select = document.getElementById('userSelect');
    select.innerHTML = '<option value="">-- 请选择用户 --</option>';

    userData.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = `用户 ${user.id} - ${user.professionalCategory} - ${user.attitude}`;
        select.appendChild(option);
    });
}

// 选择用户
function selectUser(userId) {
    selectedUser = userData.find(user => user.id == userId);

    if (!selectedUser) {
        document.getElementById('selectedUserInfo').style.display = 'none';
        document.getElementById('analyzeBtn').disabled = true;
        return;
    }

    const userInfoGrid = document.getElementById('userInfoGrid');
    userInfoGrid.innerHTML = `
    <div class="info-item">
        <div class="info-label">职业类别</div>
        <div class="info-value">${selectedUser.professionalCategory}</div>
    </div>
    <div class="info-item">
        <div class="info-label">态度</div>
        <div class="info-value">${selectedUser.attitude}</div>
    </div>
    <div class="info-item">
        <div class="info-label">身份</div>
        <div class="info-value">${selectedUser.identity}</div>
    </div>
    <div class="info-item">
        <div class="info-label">风格</div>
        <div class="info-value">${selectedUser.style}</div>
    </div>
    <div class="info-item">
        <div class="info-label">语言</div>
        <div class="info-value">${selectedUser.language}</div>
    </div>
    <div class="info-item">
        <div class="info-label">粉丝数</div>
        <div class="info-value">${selectedUser.followers.toLocaleString()}</div>
    </div>
    <div class="info-item">
        <div class="info-label">关注数</div>
        <div class="info-value">${selectedUser.following}</div>
    </div>
    <div class="info-item">
        <div class="info-label">注册时间</div>
        <div class="info-value">${selectedUser.register}</div>
    </div>
    `;

    document.getElementById('selectedUserInfo').style.display = 'block';
    document.getElementById('analyzeBtn').disabled = false;

    switchTab('user-analysis');
}

// 分析用户
async function analyzeUser() {
    if (!selectedUser) {
        alert('请先选择用户');
        return;
    }

    document.getElementById('analyzeSpinner').style.display = 'inline-block';
    document.getElementById('analyzeText').textContent = '分析中...';
    document.getElementById('analyzeBtn').disabled = true;

    try {
        console.log('开始分析用户:', selectedUser.id);

        // 1. 生成预测事件
        let predictedEvent;
        try {
            predictedEvent = await generatePredictedEvent();
            console.log('Ollama生成事件成功:', predictedEvent);
        } catch (error) {
            console.warn('Ollama连接失败，使用模拟事件数据:', error);
            predictedEvent = generateMockData("predictedEvent");
            showMockDataNotification();
        }
        document.getElementById('predictedEvent').innerHTML = `<strong>生成的事件:</strong> ${predictedEvent}`;

        // 2. 生成预测推文
        let predictedTweet;
        try {
            predictedTweet = await generatePredictedTweet(predictedEvent);
            console.log('Ollama生成推文成功:', predictedTweet);
        } catch (error) {
            console.warn('Ollama连接失败，使用模拟推文数据:', error);
            predictedTweet = generateMockData("predictedTweet");
            showMockDataNotification();
        }
        document.getElementById('predictedTweet').innerHTML = `<strong>预测推文:</strong> ${predictedTweet}`;

        // 3. 计算影响力得分
        const influenceScore = calculateInfluenceScore();
        const influenceFactors = calculateInfluenceFactors();

        // 4. 生成风险报告和应对措施
        let diplomaticResponse, mediaResponse;

        try {
            diplomaticResponse = await generateDiplomaticResponse(predictedEvent, predictedTweet);
            mediaResponse = await generateMediaResponse(predictedEvent, predictedTweet);
        } catch (error) {
            console.warn('Ollama连接失败，使用模拟应对措施数据:', error);
            diplomaticResponse = generateMockData("diplomaticResponse");
            mediaResponse = generateMockData("mediaResponse");
            showMockDataNotification();
        }

        // 显示分析结果
        displayAnalysisResults(influenceScore, influenceFactors);
        displayRiskReport(influenceScore, diplomaticResponse, mediaResponse);

        // 切换到风险报告标签页
        switchTab('risk-report');

    } catch (error) {
        console.error('分析失败:', error);
        alert('分析失败: ' + error.message);
    } finally {
        document.getElementById('analyzeSpinner').style.display = 'none';
        document.getElementById('analyzeText').textContent = '深度分析用户';
        document.getElementById('analyzeBtn').disabled = false;
    }
}

// 生成预测事件
async function generatePredictedEvent() {
    const prompt = `请生成一个可能发生的、关于南海的、可能对中国形象造成负面影响的模拟事件。
    要求事件描述简洁明了，一行文字。
    例如：南海中国船只与外国渔船发生碰撞事件。
    请直接输出事件描述，不要额外说明。`;

    return await callOllama(prompt);
}

// 生成预测推文
async function generatePredictedTweet(event) {
    const prompt = `你是一个社交媒体分析专家，需要根据用户的推文风格来生成新的推文。

    用户信息：
    - 职业：${selectedUser.professionalCategory}
    - 身份：${selectedUser.identity}
    - 态度倾向：${selectedUser.attitude}
    - 语言：${selectedUser.language}
    - 内容风格：${selectedUser.style}

    用户的历史推文风格示例：
    "${selectedUser.tweets}"

    模拟事件：
    "${event}"

    请基于以下要求生成一条推文：
    1. 完全模仿该用户的推文风格、语气和表达方式
    2. 保持与用户态度倾向一致：${selectedUser.attitude}
    3. 使用用户常用的语言风格和表达习惯
    4. 推文长度控制在50-100字之间
    5. 内容要自然、真实，就像用户本人写的一样

    请直接生成推文内容，不需要额外的说明：`;

    return await callOllama(prompt);
}

// 计算影响力得分
function calculateInfluenceScore() {
    const followers = selectedUser.followers || 0;
    const followersScore = Math.min(followers / 1000, 50);

    const likes = selectedUser.likes || 0;
    const comments = selectedUser.comment || 0;
    const forwards = selectedUser.forward || 0;

    const engagementRate = (likes + comments + forwards) / Math.max(followers, 1);
    const engagementScore = Math.min(engagementRate * 1000, 20);

    const professionalWeights = {
        'media personality': 15,
        'Media & News Company': 20,
        'Journalist': 15,
        'doctor': 5,
        'director': 10,
        'personal': 3
    };
    const professionalScore = professionalWeights[selectedUser.professionalCategory] || 5;

    const attitudeScore = selectedUser.attitude === 'opposition' ? 10 : 5;

    const totalScore = followersScore + engagementScore + professionalScore + attitudeScore;

    return Math.min(Math.round(totalScore), 100);
}

// 计算影响力因素
function calculateInfluenceFactors() {
    const followers = selectedUser.followers || 0;
    const likes = selectedUser.likes || 0;
    const comments = selectedUser.comment || 0;
    const forwards = selectedUser.forward || 0;
    const views = selectedUser.views || 0;

    return {
        followers: Math.min(followers / 1000, 100),
        engagement: Math.min(((likes + comments + forwards) / Math.max(followers, 1)) * 1000, 100),
        credibility: selectedUser.professionalCategory === 'media personality' ||
            selectedUser.professionalCategory === 'Journalist' ? 80 : 50,
        reach: Math.min(views / 1000, 100)
    };
}

// 生成外交发言人应对措施
async function generateDiplomaticResponse(event, tweet) {
    const prompt = `假设发生以下事件：${event}
    有社交媒体用户发表了以下推文：
    "${tweet}"

    请从中国外交发言人的角度，撰写一段回应，以挽回国家形象。
    要求：专业、有力、基于事实，长度在100-200字之间。

    请直接输出回应内容，不要额外说明。`;

    return await callOllama(prompt);
}

// 生成国内主流媒体应对措施
async function generateMediaResponse(event, tweet) {
    const prompt = `假设发生以下事件：${event}
    有社交媒体用户发表了以下推文：
    "${tweet}"

    请从中国主流媒体的角度，撰写一条推文，以回击不实信息，维护国家形象。
    要求：客观、有力、基于事实，长度在50-100字之间。

    请直接输出推文内容，不要额外说明。`;

    return await callOllama(prompt);
}

// 显示分析结果
function displayAnalysisResults(score, factors) {
    document.getElementById('analysisResults').style.display = 'block';

    let riskClass = 'risk-low';
    if (score >= 70) riskClass = 'risk-high';
    else if (score >= 40) riskClass = 'risk-medium';

    document.getElementById('influenceScore').innerHTML = `
    <p>影响力得分: <span class="${riskClass}">${score}/100</span></p>
    <p>基于粉丝数、互动率和用户特征的综合评估</p>
    `;

    updateInfluenceChart(score, factors);
}

// 更新影响力图表
function updateInfluenceChart(score, factors) {
    const ctx = document.getElementById('influenceChart').getContext('2d');

    if (analysisChart) {
        analysisChart.destroy();
    }

    analysisChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['粉丝基数', '互动率', '可信度', '传播范围', '内容影响力'],
            datasets: [{
                label: '影响力因素',
                data: [
                    factors.followers || 50,
                    factors.engagement || 50,
                    factors.credibility || 50,
                    factors.reach || 50,
                    score
                ],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgb(54, 162, 235)',
                pointBackgroundColor: 'rgb(54, 162, 235)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(54, 162, 235)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });
}

// 显示风险报告
function displayRiskReport(score, diplomaticResponse, mediaResponse) {
    document.getElementById('riskResults').style.display = 'block';

    let riskLevel, riskClass, riskDescription;

    if (score >= 70) {
        riskLevel = "高风险";
        riskClass = "risk-high";
        riskDescription = "此用户具有较高影响力，其负面言论可能对中国形象造成显著损害";
    } else if (score >= 40) {
        riskLevel = "中风险";
        riskClass = "risk-medium";
        riskDescription = "此用户具有一定影响力，需关注其言论动向";
    } else {
        riskLevel = "低风险";
        riskClass = "risk-low";
        riskDescription = "此用户影响力有限，风险较低";
    }

    document.getElementById('riskLevel').innerHTML = `
    <p>风险等级: <span class="${riskClass}">${riskLevel}</span></p>
    <p>${riskDescription}</p>
    `;

    renderKnowledgeGraph();

    document.getElementById('diplomaticResponse').innerHTML = `<strong>外交发言人回应:</strong> ${diplomaticResponse}`;
    document.getElementById('mediaResponse').innerHTML = `<strong>主流媒体应对:</strong> ${mediaResponse}`;

    document.getElementById('detailedReport').innerHTML = `
    <h3>详细分析报告</h3>
    <p><strong>用户画像:</strong> ${selectedUser.professionalCategory} - ${selectedUser.identity}</p>
    <p><strong>态度倾向:</strong> ${selectedUser.attitude}</p>
    <p><strong>内容风格:</strong> ${selectedUser.style}</p>
    <p><strong>语言偏好:</strong> ${selectedUser.language}</p>
    <p><strong>影响力分析:</strong> 基于用户数据和行为模式的分析，综合得分 ${score}/100</p>
    <p><strong>风险评估:</strong> ${riskDescription}</p>
    <p><strong>监测建议:</strong> 定期关注该用户的言论动向，特别是在涉及中国相关议题时</p>
    `;
}

// 渲染知识图谱
function renderKnowledgeGraph() {
    const container = document.getElementById('knowledgeGraph');
    let graphData;

    try {
        graphData = generateMockKnowledgeGraph();
    } catch (error) {
        console.warn('知识图谱生成失败，使用备用数据:', error);
        graphData = {
            nodes: [
                { id: 1, label: "用户", group: "user" },
                { id: 2, label: "分析对象", group: "attribute" },
                { id: 3, label: "风险等级", group: "risk" },
                { id: 4, label: "应对策略", group: "strategy" }
            ],
            edges: [
                { from: 1, to: 2, label: "分析" },
                { from: 2, to: 3, label: "评估" },
                { from: 3, to: 4, label: "生成" }
            ]
        };
    }

    const options = {
        nodes: {
            shape: 'dot',
            size: 25,
            font: {
                size: 14,
                face: 'Tahoma'
            },
            borderWidth: 2
        },
        edges: {
            width: 2,
            font: {
                size: 12,
                align: 'middle'
            },
            arrows: {
                to: { enabled: true, scaleFactor: 1 }
            },
            smooth: {
                enabled: true,
                type: 'continuous'
            }
        },
        physics: {
            stabilization: true,
            barnesHut: {
                gravitationalConstant: -8000,
                springConstant: 0.04,
                springLength: 95
            }
        },
        groups: {
            user: { color: { background: '#4361ee', border: '#2a4dcc' } },
            attribute: { color: { background: '#4cc9f0', border: '#2bb0d0' } },
            metric: { color: { background: '#f72585', border: '#d1156a' } },
            risk: { color: { background: '#f8961e', border: '#d97c0f' } },
            topic: { color: { background: '#7209b7', border: '#56078c' } },
            strategy: { color: { background: '#2ecc71', border: '#25a25a' } }
        }
    };

    try {
        knowledgeGraph = new vis.Network(container, graphData, options);
    } catch (error) {
        console.error('知识图谱渲染失败:', error);
        container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666;">
        <div style="text-align: center;">
            <div style="font-size: 48px; margin-bottom: 10px;">📊</div>
            <div>知识图谱加载失败</div>
            <div style="font-size: 12px; margin-top: 5px;">使用模拟数据模式</div>
        </div>
    </div>
    `;
    }
}

// 文件上传处理
document.getElementById('dataFile').addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop().toLowerCase();
    const allowedExtensions = ['csv', 'json', 'xlsx', 'xls'];

    if (!allowedExtensions.includes(fileExtension)) {
        alert('不支持的文件格式。请上传CSV、JSON或Excel文件。');
        event.target.value = '';
        return;
    }

    console.log(`选择的文件：${file.name}，类型：${fileExtension}，大小：${(file.size / 1024).toFixed(2)} KB`);

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            let content = e.target.result;
            let parsedData = [];

            if (fileExtension === 'csv') {
                parsedData = parseCSV(content);
            } else if (fileExtension === 'json') {
                parsedData = JSON.parse(content);
            } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
                parsedData = parseExcel(content);
            }

            if (parsedData && parsedData.length > 0) {
                userData = parsedData;
                updateDataPreview();
                updateUserSelect();
                alert('数据导入成功！共导入 ' + parsedData.length + ' 条记录');
            } else {
                throw new Error('文件内容为空或格式不正确');
            }

        } catch (error) {
            console.error('文件解析失败:', error);
            alert('文件解析失败: ' + error.message);
        }
    };

    if (fileExtension === 'xlsx' || fileExtension === 'xls') {
        reader.readAsArrayBuffer(file);
    } else {
        reader.readAsText(file);
    }
});

// Excel文件解析函数
function parseExcel(arrayBuffer) {
    try {
        console.log('开始解析Excel文件...');

        const workbook = XLSX.read(arrayBuffer, { type: 'array' });

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        console.log('Excel原始数据:', jsonData);

        if (!jsonData || jsonData.length === 0) {
            throw new Error('Excel文件为空或没有数据');
        }

        const formattedData = jsonData.map((row, index) => {
            const safeGet = (obj, keys) => {
                for (let key of keys) {
                    if (obj[key] !== undefined && obj[key] !== null && obj[key] !== '') {
                        return obj[key];
                    }
                }
                return '';
            };

            return {
                id: safeGet(row, ['id', 'ID', 'Id']) || (index + 1),
                professionalCategory: safeGet(row, ['professionalCategory', 'Professional Categories', 'category', '职业类别']),
                introduction: safeGet(row, ['introduction', 'Introduction', '简介']),
                tweets: safeGet(row, ['tweets', 'Tweets', '推文']),
                attitude: safeGet(row, ['attitude', 'Attitude', '态度']),
                identity: safeGet(row, ['identity', 'Identity', '身份']),
                style: safeGet(row, ['style', 'Style', '风格']),
                followers: parseInt(safeGet(row, ['followers', 'Followers', '粉丝数'])) || 0,
                following: parseInt(safeGet(row, ['following', 'Following', '关注数'])) || 0,
                xDescribe: safeGet(row, ['xDescribe', 'X-describe', 'describe', 'X描述']),
                register: safeGet(row, ['register', 'Register', '注册时间']),
                language: safeGet(row, ['language', 'Language', '语言']),
                forward: parseInt(safeGet(row, ['forward', 'Forward', '转发'])) || 0,
                comment: parseInt(safeGet(row, ['comment', 'Comment', '评论'])) || 0,
                likes: parseInt(safeGet(row, ['likes', 'Likes', '点赞'])) || 0,
                views: parseInt(safeGet(row, ['views', 'Views', '浏览'])) || 0
            };
        });

        console.log('格式化后的数据:', formattedData);
        return formattedData;

    } catch (error) {
        console.error('Excel解析错误:', error);
        throw new Error('Excel文件解析失败: ' + error.message);
    }
}

// 简单的CSV解析函数
function parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());

    const data = [];
    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;

        const values = lines[i].split(',').map(v => v.trim());
        const item = {};

        headers.forEach((header, index) => {
            let value = values[index] || '';

            if (!isNaN(value) && value !== '') {
                value = Number(value);
            }

            item[header] = value;
        });

        data.push(item);
    }

    return data;
}

// 页面加载时初始化
window.onload = function () {
    checkOllamaStatus();
};
