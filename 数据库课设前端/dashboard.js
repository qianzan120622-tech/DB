// 仪表板主逻辑文件
document.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    checkLoginStatus();

    // 加载所有数据
    loadDashboardData();

    // 初始化图表
    initializeCharts();

    // 设置自动刷新
    setupAutoRefresh();

    // 绑定事件监听器
    bindEventListeners();
});

// 检查登录状态
function checkLoginStatus() {
    const userData = JSON.parse(localStorage.getItem('forestry_user') || '{}');
    const token = localStorage.getItem('forestry_token');

    if (!userData.id || !token) {
        // 未登录，跳转到登录页
        window.location.href = 'login.html';
        return;
    }

    // 更新用户信息显示
    updateUserInfo(userData);
}

// 更新用户信息显示
function updateUserInfo(userData) {
    const usernameElement = document.getElementById('username');
    const userRoleElement = document.getElementById('user-role');
    const userAvatarElement = document.getElementById('user-avatar');

    if (usernameElement) {
        usernameElement.textContent = userData.username || '用户';
    }

    if (userRoleElement) {
        const roleMap = {
            'admin': '系统管理员',
            'ranger': '护林员',
            'data_admin': '数据管理员',
            'public': '公众用户'
        };
        userRoleElement.textContent = roleMap[userData.role] || userData.role || '用户';
    }

    if (userAvatarElement) {
        // 如果有头像则显示头像，否则显示首字母
        if (userData.avatar) {
            userAvatarElement.innerHTML = `<img src="${userData.avatar}" alt="头像">`;
        } else {
            const name = userData.username || userData.real_name || '用户';
            const firstChar = name.charAt(0).toUpperCase();
            userAvatarElement.innerHTML = `<span>${firstChar}</span>`;
        }
    }
}

// 加载仪表板数据
function loadDashboardData() {
    showLoading();

    // 模拟API调用延迟
    setTimeout(() => {
        // 1. 获取统计卡片数据（对应API中的/dashboard）
        loadStatsData();

        // 2. 获取预警列表
        loadWarningData();

        // 3. 获取区域数据
        loadRegionData();

        // 4. 获取设备状态
        loadDeviceStatus();

        // 5. 获取最近活动
        loadRecentActivity();

        // 6. 获取实时监测数据
        loadMonitoringData();

        hideLoading();
    }, 1000);
}

// 加载统计卡片数据
function loadStatsData() {
    // 使用模拟数据
    const stats = window.mockDashboardData?.stats || {
        sensor_total: 156,
        sensor_online: 142,
        warning_today: 23,
        warning_pending: 8,
        device_total: 89,
        device_fault: 3,
        resource_total: 25480,
        tree_count: 15600
    };

    // 更新DOM
    document.getElementById('sensor-total').textContent = stats.sensor_total;
    document.getElementById('sensor-online').textContent = stats.sensor_online;
    document.getElementById('warning-today').textContent = stats.warning_today;
    document.getElementById('warning-pending').textContent = stats.warning_pending;
    document.getElementById('device-total').textContent = stats.device_total;
    document.getElementById('device-fault').textContent = stats.device_fault;
    document.getElementById('resource-total').textContent = formatNumber(stats.resource_total);
    document.getElementById('tree-count').textContent = formatNumber(stats.tree_count);

    // 更新最后更新时间
    const now = new Date();
    document.getElementById('last-update').textContent = formatTime(now);

    // 更新数据采集频率（模拟）
    document.getElementById('data-count').textContent = Math.floor(Math.random() * 50) + 20;
}

// 加载预警数据
function loadWarningData() {
    const warnings = window.mockDashboardData?.warnings || [
        {
            id: 1,
            type: 'critical',
            title: '东山区域温度异常',
            description: '检测到温度超过38℃，存在火灾风险',
            time: '10分钟前',
            region: '东山区域'
        },
        {
            id: 2,
            type: 'warning',
            title: '传感器离线',
            description: '西区传感器节点S-023离线超过2小时',
            time: '30分钟前',
            region: '西山区域'
        },
        {
            id: 3,
            type: 'info',
            title: '湿度偏低',
            description: '南草场湿度低于20%，注意旱情',
            time: '1小时前',
            region: '南山草场'
        }
    ];

    const warningList = document.getElementById('warning-list');

    if (warnings.length === 0) {
        warningList.innerHTML = `
            <div class="warning-empty">
                <i class="fas fa-check-circle"></i>
                <p>暂无新的预警信息</p>
            </div>
        `;
        return;
    }

    warningList.innerHTML = '';

    warnings.forEach(warning => {
        const warningItem = document.createElement('div');
        warningItem.className = `warning-item ${warning.type}`;
        warningItem.innerHTML = `
            <div class="warning-icon">
                <i class="fas fa-exclamation-circle"></i>
            </div>
            <div class="warning-content">
                <div class="warning-title">${warning.title}</div>
                <div class="warning-desc">${warning.description}</div>
                <div class="warning-time">${warning.time} • ${warning.region}</div>
            </div>
            <div class="warning-actions">
                <button class="btn-mini primary" onclick="handleWarning(${warning.id}, 'handle')">处理</button>
                <button class="btn-mini secondary" onclick="handleWarning(${warning.id}, 'ignore')">忽略</button>
            </div>
        `;
        warningList.appendChild(warningItem);
    });

    // 更新通知数量
    document.getElementById('notification-count').textContent = warnings.length;
}

// 加载区域数据
function loadRegionData() {
    const regions = window.mockDashboardData?.regions || [
        { id: 1, name: '东山区域', sensor_count: 15, status: 'online' },
        { id: 2, name: '西山区域', sensor_count: 8, status: 'warning' },
        { id: 3, name: '南山草场', sensor_count: 12, status: 'online' },
        { id: 4, name: '北湖湿地', sensor_count: 6, status: 'offline' }
    ];

    // 更新区域选择框
    const regionSelect = document.getElementById('region-select');
    regionSelect.innerHTML = '<option value="all">全部区域</option>';

    regions.forEach(region => {
        const option = document.createElement('option');
        option.value = region.id;
        option.textContent = region.name;
        regionSelect.appendChild(option);
    });
}

// 加载设备状态
function loadDeviceStatus() {
    const deviceStats = window.mockDashboardData?.device_stats || {
        online: 142,
        offline: 8,
        fault: 6
    };

    // 更新图例
    document.getElementById('device-online-count').textContent = deviceStats.online;
    document.getElementById('device-offline-count').textContent = deviceStats.offline;
    document.getElementById('device-fault-count').textContent = deviceStats.fault;

    // 更新饼图数据
    if (window.deviceChart) {
        window.deviceChart.data.datasets[0].data = [
            deviceStats.online,
            deviceStats.offline,
            deviceStats.fault
        ];
        window.deviceChart.update();
    }
}

// 加载最近活动
function loadRecentActivity() {
    const activities = window.mockDashboardData?.activities || [
        {
            type: 'warning',
            text: '张三处理了东山区域火灾预警',
            time: '5分钟前'
        },
        {
            type: 'sensor',
            text: '新增5个温湿度传感器',
            time: '30分钟前'
        },
        {
            type: 'resource',
            text: '李四更新了松树林资源信息',
            time: '2小时前'
        },
        {
            type: 'user',
            text: '王五以访客身份登录系统',
            time: '3小时前'
        },
        {
            type: 'system',
            text: '系统自动生成本周报表',
            time: '5小时前'
        }
    ];

    const activityList = document.getElementById('activity-list');
    activityList.innerHTML = '';

    const typeIcons = {
        warning: 'fa-exclamation-triangle',
        sensor: 'fa-microchip',
        resource: 'fa-leaf',
        user: 'fa-user',
        system: 'fa-cog'
    };

    const typeColors = {
        warning: '#e74c3c',
        sensor: '#3498db',
        resource: '#2ecc71',
        user: '#9b59b6',
        system: '#f39c12'
    };

    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon" style="background: ${typeColors[activity.type] + '20'}; color: ${typeColors[activity.type]}">
                <i class="fas ${typeIcons[activity.type]}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        activityList.appendChild(activityItem);
    });
}

// 加载监测数据并更新图表
function loadMonitoringData() {
    const monitoringData = window.mockDashboardData?.monitoring || {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
        temperature: [18.5, 16.2, 22.8, 28.5, 26.3, 23.1, 21.4],
        humidity: [75, 78, 65, 58, 62, 68, 72]
    };

    // 更新实时数据显示
    const latestTemp = monitoringData.temperature[monitoringData.temperature.length - 1];
    const latestHumidity = monitoringData.humidity[monitoringData.humidity.length - 1];

    document.getElementById('current-temp').textContent = latestTemp.toFixed(1);
    document.getElementById('current-humidity').textContent = latestHumidity.toFixed(0);

    // 随机生成趋势
    const tempTrend = (Math.random() * 2 - 1).toFixed(1);
    const humidityTrend = (Math.random() * 5 - 2.5).toFixed(1);

    const tempTrendElement = document.querySelector('.temp-trend');
    const humidityTrendElement = document.querySelector('.humidity-trend');

    if (tempTrend > 0) {
        tempTrendElement.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.abs(tempTrend)}℃`;
        tempTrendElement.style.color = '#e74c3c';
    } else {
        tempTrendElement.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(tempTrend)}℃`;
        tempTrendElement.style.color = '#3498db';
    }

    if (humidityTrend > 0) {
        humidityTrendElement.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.abs(humidityTrend)}%`;
        humidityTrendElement.style.color = '#3498db';
    } else {
        humidityTrendElement.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(humidityTrend)}%`;
        humidityTrendElement.style.color = '#e74c3c';
    }

    // 更新图表数据
    if (window.monitoringChart) {
        window.monitoringChart.data.labels = monitoringData.labels;
        window.monitoringChart.data.datasets[0].data = monitoringData.temperature;
        window.monitoringChart.data.datasets[1].data = monitoringData.humidity;
        window.monitoringChart.update();
    }
}

// 初始化图表
function initializeCharts() {
    // 1. 监测数据图表
    const monitoringCtx = document.getElementById('monitoring-chart');
    if (monitoringCtx) {
        window.monitoringChart = new Chart(monitoringCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: '温度(℃)',
                        data: [],
                        borderColor: '#e74c3c',
                        backgroundColor: 'rgba(231, 76, 60, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: '湿度(%)',
                        data: [],
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'nearest'
                }
            }
        });
    }

    // 2. 设备状态饼图
    const deviceCtx = document.getElementById('device-chart');
    if (deviceCtx) {
        window.deviceChart = new Chart(deviceCtx, {
            type: 'doughnut',
            data: {
                labels: ['正常', '离线', '故障'],
                datasets: [{
                    data: [142, 8, 6],
                    backgroundColor: [
                        '#2ecc71',
                        '#95a5a6',
                        '#e74c3c'
                    ],
                    borderWidth: 2,
                    borderColor: 'white'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = Math.round((value / total) * 100);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
}

// 设置自动刷新
function setupAutoRefresh() {
    // 每30秒刷新一次数据
    setInterval(() => {
        loadDashboardData();
    }, 30000);
}

// 绑定事件监听器
function bindEventListeners() {
    // 刷新按钮
    document.querySelectorAll('.btn-secondary').forEach(btn => {
        if (btn.textContent.includes('刷新')) {
            btn.addEventListener('click', refreshAll);
        }
    });

    // 生成报表按钮
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('日报')) {
            btn.addEventListener('click', generateReport);
        }
    });
}

// 显示加载中
function showLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

// 隐藏加载中
function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// 刷新所有数据
function refreshAll() {
    showLoading();

    // 模拟刷新延迟
    setTimeout(() => {
        loadDashboardData();

        // 显示刷新成功提示
        showNotification('数据刷新成功', 'success');
    }, 800);
}

// 生成日报
function generateReport() {
    showLoading();

    // 模拟生成报表
    setTimeout(() => {
        hideLoading();

        // 显示报表生成成功
        showNotification('日报生成成功！已保存到报表中心', 'success');

        // 在活动记录中添加一条
        const activityList = document.getElementById('activity-list');
        const newActivity = document.createElement('div');
        newActivity.className = 'activity-item';
        newActivity.innerHTML = `
            <div class="activity-icon" style="background: rgba(46, 204, 113, 0.1); color: #2ecc71">
                <i class="fas fa-file-export"></i>
            </div>
            <div class="activity-content">
                <div class="activity-text">系统生成了每日运行报告</div>
                <div class="activity-time">刚刚</div>
            </div>
        `;

        // 插入到最前面
        if (activityList.firstChild) {
            activityList.insertBefore(newActivity, activityList.firstChild);
        } else {
            activityList.appendChild(newActivity);
        }
    }, 1500);
}

// 处理预警
function handleWarning(warningId, action) {
    showLoading();

    setTimeout(() => {
        hideLoading();

        let message = '';
        if (action === 'handle') {
            message = `预警 #${warningId} 已标记为处理中`;
        } else {
            message = `预警 #${warningId} 已忽略`;
        }

        showNotification(message, 'success');

        // 从列表中移除
        const warningItems = document.querySelectorAll('.warning-item');
        warningItems.forEach(item => {
            if (item.querySelector('.btn-mini')?.onclick?.toString().includes(warningId)) {
                item.style.opacity = '0.5';
                item.style.pointerEvents = 'none';

                setTimeout(() => {
                    item.remove();

                    // 如果没有预警了，显示空状态
                    const warningList = document.getElementById('warning-list');
                    if (warningList.children.length === 0) {
                        warningList.innerHTML = `
                            <div class="warning-empty">
                                <i class="fas fa-check-circle"></i>
                                <p>暂无新的预警信息</p>
                            </div>
                        `;
                    }
                }, 300);
            }
        });

        // 更新通知数量
        const badge = document.getElementById('notification-count');
        const currentCount = parseInt(badge.textContent) || 0;
        badge.textContent = Math.max(0, currentCount - 1);
    }, 800);
}

// 切换图表显示
function toggleChart(type) {
    const buttons = document.querySelectorAll('.card-actions .btn-small');
    buttons.forEach(btn => btn.classList.remove('active'));

    event.target.classList.add('active');

    if (window.monitoringChart) {
        if (type === 'temperature') {
            window.monitoringChart.data.datasets[0].hidden = false;
            window.monitoringChart.data.datasets[1].hidden = true;
        } else if (type === 'humidity') {
            window.monitoringChart.data.datasets[0].hidden = true;
            window.monitoringChart.data.datasets[1].hidden = false;
        } else {
            window.monitoringChart.data.datasets[0].hidden = false;
            window.monitoringChart.data.datasets[1].hidden = false;
        }
        window.monitoringChart.update();
    }
}

// 快速操作
function quickAction(action) {
    showLoading();

    setTimeout(() => {
        hideLoading();

        const actions = {
            report: { title: '上报异常', message: '异常上报成功，已通知相关人员' },
            inspect: { title: '设备巡检', message: '巡检任务已创建，预计30分钟完成' },
            resource: { title: '新增资源', message: '资源信息已保存，待管理员审核' },
            export: { title: '导出数据', message: '数据导出成功，已保存到下载目录' }
        };

        const actionInfo = actions[action];
        if (actionInfo) {
            showNotification(actionInfo.message, 'success');
        }
    }, 800);
}

// 查看分析结果
function viewAnalysis(type) {
    showLoading();

    setTimeout(() => {
        hideLoading();

        const analysisTitles = {
            'risk-matrix': '区域灾害矩阵分析',
            'zombie-devices': '僵尸设备排查结果',
            'ranger-rank': '护林员绩效排行榜'
        };

        const title = analysisTitles[type] || '分析详情';
        alert(`正在打开：${title}\n\n这是根据API文档中复杂SQL查询生成的分析结果。\n\n对应API接口：/analysis/${type}`);
    }, 500);
}

// 显示完整分析
function showAnalysis() {
    alert('分析功能完整页面正在开发中...\n\n这个页面将展示：\n1. 区域灾害透视矩阵（复杂SQL #1）\n2. 设备温度滑动平均（复杂SQL #2）\n3. 僵尸设备排查（复杂SQL #3）\n4. 护林员绩效排行（复杂SQL #4）\n5. 资源增长环比（复杂SQL #5）');
}

// 切换主题
function switchTheme() {
    const currentTheme = localStorage.getItem('forestry_theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    localStorage.setItem('forestry_theme', newTheme);
    document.body.classList.toggle('dark-theme', newTheme === 'dark');

    showNotification(`已切换到${newTheme === 'dark' ? '深色' : '浅色'}主题`, 'success');
}

// 登出
function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('forestry_token');
        localStorage.removeItem('forestry_user');
        window.location.href = 'login.html';
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建一个临时通知元素
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;

    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 30px;
        background: ${type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // 3秒后自动移除
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 3000);
}

// 工具函数：格式化数字
function formatNumber(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + '千';
    }
    return num.toString();
}

// 工具函数：格式化时间
function formatTime(date) {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return '刚刚';
    if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`;
    return `${Math.floor(diff / 86400)}天前`;
}

// 为按钮添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .notification-toast button {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .dark-theme {
        background: #1a1a1a;
        color: #f0f0f0;
    }
    
    .dark-theme .card,
    .dark-theme .page-header {
        background: #2d2d2d;
        color: #f0f0f0;
    }
    
    .dark-theme .stat-content h3,
    .dark-theme .warning-desc,
    .dark-theme .region-label,
    .dark-theme .subtitle {
        color: #aaa;
    }
`;
document.head.appendChild(style);