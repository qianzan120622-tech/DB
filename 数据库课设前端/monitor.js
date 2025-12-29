// 环境监测页面主逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    checkLoginStatus();

    // 初始化页面
    initializePage();

    // 加载数据
    loadInitialData();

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

// 初始化页面
function initializePage() {
    // 初始化图表
    initializeCharts();

    // 初始化区域选择
    initializeRegions();

    // 初始化时间范围选择
    initializeTimeRange();
}

// 初始化图表
function initializeCharts() {
    // 温度图表
    const tempCtx = document.getElementById('temperature-chart');
    if (tempCtx) {
        window.temperatureChart = new Chart(tempCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: '温度(℃)',
                    data: [18.5, 16.2, 22.8, 28.5, 26.3, 23.1],
                    borderColor: '#e74c3c',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#e74c3c',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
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
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#666'
                        }
                    },
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            color: '#666'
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

    // 湿度图表
    const humidityCtx = document.getElementById('humidity-chart');
    if (humidityCtx) {
        window.humidityChart = new Chart(humidityCtx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: '湿度(%)',
                    data: [75, 78, 65, 58, 62, 68],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#3498db',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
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
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#666'
                        }
                    },
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            color: '#666'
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

    // 空气质量图表
    const airCtx = document.getElementById('air-quality-chart');
    if (airCtx) {
        window.airQualityChart = new Chart(airCtx, {
            type: 'bar',
            data: {
                labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
                datasets: [{
                    label: 'AQI指数',
                    data: [45, 52, 38, 42, 48, 50, 44],
                    backgroundColor: [
                        '#2ecc71', '#2ecc71', '#2ecc71',
                        '#3498db', '#3498db', '#f39c12', '#2ecc71'
                    ],
                    borderWidth: 0,
                    borderRadius: 4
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
                                let quality = '优';
                                const value = context.raw;
                                if (value > 100) quality = '重度污染';
                                else if (value > 80) quality = '中度污染';
                                else if (value > 60) quality = '轻度污染';
                                else if (value > 40) quality = '良';
                                return `AQI: ${value} (${quality})`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#666'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            color: '#666'
                        }
                    }
                }
            }
        });
    }

    // 气候趋势图表
    const climateTrendCtx = document.getElementById('climate-trend-chart');
    if (climateTrendCtx) {
        window.climateTrendChart = new Chart(climateTrendCtx, {
            type: 'line',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                    {
                        label: '温度(℃)',
                        data: [5, 8, 12, 18, 22, 26, 28, 27, 23, 17, 11, 6],
                        borderColor: '#e74c3c',
                        backgroundColor: 'rgba(231, 76, 60, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: '湿度(%)',
                        data: [65, 68, 70, 72, 75, 78, 80, 78, 75, 70, 68, 65],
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
                        },
                        ticks: {
                            color: '#666'
                        }
                    },
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            color: '#666'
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

    // 气候对比图表
    const climateCompareCtx = document.getElementById('climate-comparison-chart');
    if (climateCompareCtx) {
        window.climateComparisonChart = new Chart(climateCompareCtx, {
            type: 'bar',
            data: {
                labels: ['东山区域', '西山区域', '南山草场', '北湖湿地'],
                datasets: [
                    {
                        label: '平均温度(℃)',
                        data: [24.5, 22.8, 20.3, 18.7],
                        backgroundColor: 'rgba(231, 76, 60, 0.8)',
                        borderColor: '#e74c3c',
                        borderWidth: 1
                    },
                    {
                        label: '平均湿度(%)',
                        data: [65, 68, 72, 75],
                        backgroundColor: 'rgba(52, 152, 219, 0.8)',
                        borderColor: '#3498db',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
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
                        },
                        ticks: {
                            color: '#666'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            color: '#666'
                        }
                    }
                }
            }
        });
    }
}

// 初始化区域选择
function initializeRegions() {
    const regions = [
        { id: 1, name: '东山区域' },
        { id: 2, name: '西山区域' },
        { id: 3, name: '南山草场' },
        { id: 4, name: '北湖湿地' }
    ];

    // 更新所有区域选择器
    const regionSelectors = [
        'region-filter',
        'climate-region'
    ];

    regionSelectors.forEach(selectorId => {
        const selector = document.getElementById(selectorId);
        if (selector) {
            selector.innerHTML = '<option value="all">全部区域</option>';
            regions.forEach(region => {
                const option = document.createElement('option');
                option.value = region.id;
                option.textContent = region.name;
                selector.appendChild(option);
            });
        }
    });
}

// 初始化时间范围选择
function initializeTimeRange() {
    const timeRangeSelect = document.getElementById('time-range-filter');
    if (timeRangeSelect) {
        timeRangeSelect.addEventListener('change', function() {
            const customRange = document.getElementById('custom-time-range');
            if (this.value === 'custom') {
                customRange.style.display = 'flex';
            } else {
                customRange.style.display = 'none';
            }
        });
    }
}

// 加载初始数据
function loadInitialData() {
    showLoading();

    setTimeout(() => {
        // 加载传感器数据
        loadSensorData();

        // 加载异常数据
        loadAbnormalData();

        // 加载气候统计
        loadClimateData();

        // 加载地图传感器
        loadMapSensors();

        hideLoading();
    }, 1000);
}

// 加载传感器数据
function loadSensorData() {
    const sensorData = window.mockMonitorData?.sensors || [
        {
            id: 1,
            name: '温度传感器 #001',
            type: 'temperature',
            region: '东山区域',
            location: 'A区监测点',
            value: 24.5,
            unit: '℃',
            status: 'online',
            lastUpdate: '2024-12-28 14:30:00',
            battery: 85
        },
        {
            id: 2,
            name: '湿度传感器 #001',
            type: 'humidity',
            region: '东山区域',
            location: 'A区监测点',
            value: 65,
            unit: '%',
            status: 'online',
            lastUpdate: '2024-12-28 14:30:00',
            battery: 92
        },
        {
            id: 3,
            name: '温度传感器 #002',
            type: 'temperature',
            region: '西山区域',
            location: 'B区监测点',
            value: 22.8,
            unit: '℃',
            status: 'online',
            lastUpdate: '2024-12-28 14:25:00',
            battery: 78
        },
        {
            id: 4,
            name: '摄像头 #001',
            type: 'camera',
            region: '南山草场',
            location: '入口处',
            value: '在线',
            unit: '',
            status: 'offline',
            lastUpdate: '2024-12-28 10:15:00',
            battery: 45
        },
        {
            id: 5,
            name: '湿度传感器 #002',
            type: 'humidity',
            region: '北湖湿地',
            location: '湖边监测点',
            value: 75,
            unit: '%',
            status: 'error',
            lastUpdate: '2024-12-28 13:45:00',
            battery: 32
        }
    ];

    const sensorList = document.getElementById('sensor-list');
    const mapSensorList = document.getElementById('map-sensor-list');

    if (sensorList) {
        renderSensorList(sensorData, sensorList);
    }

    if (mapSensorList) {
        renderSensorList(sensorData, mapSensorList);
    }
}

// 渲染传感器列表
function renderSensorList(sensors, container) {
    if (!sensors || sensors.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-microchip"></i>
                <p>暂无传感器数据</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    sensors.forEach(sensor => {
        const sensorItem = document.createElement('div');
        sensorItem.className = `sensor-item ${sensor.type}`;
        sensorItem.setAttribute('data-sensor-id', sensor.id);

        let statusClass = 'status-online';
        if (sensor.status === 'offline') statusClass = 'status-offline';
        if (sensor.status === 'error') statusClass = 'status-error';

        sensorItem.innerHTML = `
            <div class="sensor-header">
                <div class="sensor-name">${sensor.name}</div>
                <div class="sensor-status ${statusClass}">
                    ${sensor.status === 'online' ? '在线' : 
                      sensor.status === 'offline' ? '离线' : '异常'}
                </div>
            </div>
            <div class="sensor-info">
                <div class="info-item">
                    <div class="info-label">区域</div>
                    <div class="info-value">${sensor.region}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">位置</div>
                    <div class="info-value">${sensor.location}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">当前值</div>
                    <div class="info-value">${sensor.value}${sensor.unit}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">电量</div>
                    <div class="info-value">${sensor.battery}%</div>
                </div>
            </div>
            <div class="sensor-actions">
                <button class="sensor-action-btn action-details" onclick="viewSensorDetails(${sensor.id})">
                    <i class="fas fa-info-circle"></i> 详情
                </button>
                <button class="sensor-action-btn action-chart" onclick="viewSensorChart(${sensor.id})">
                    <i class="fas fa-chart-line"></i> 图表
                </button>
            </div>
        `;

        container.appendChild(sensorItem);
    });
}

// 加载异常数据
function loadAbnormalData() {
    const abnormalData = window.mockMonitorData?.abnormalData || [
        {
            id: 1,
            type: 'critical',
            title: '温度异常升高',
            description: '传感器 #001 检测到温度突升至38.5℃',
            sensor: '温度传感器 #001',
            region: '东山区域',
            time: '2024-12-28 14:30:00',
            value: '38.5℃',
            threshold: '35.0℃',
            status: 'unread'
        },
        {
            id: 2,
            type: 'warning',
            title: '湿度低于阈值',
            description: '传感器 #002 湿度持续低于20%',
            sensor: '湿度传感器 #002',
            region: '北湖湿地',
            time: '2024-12-28 13:45:00',
            value: '18%',
            threshold: '20%',
            status: 'unread'
        },
        {
            id: 3,
            type: 'info',
            title: '设备离线',
            description: '摄像头 #001 已离线4小时',
            sensor: '摄像头 #001',
            region: '南山草场',
            time: '2024-12-28 10:15:00',
            value: '离线',
            threshold: '在线',
            status: 'read'
        }
    ];

    // 更新异常统计
    const criticalCount = abnormalData.filter(d => d.type === 'critical').length;
    const warningCount = abnormalData.filter(d => d.type === 'warning').length;
    const infoCount = abnormalData.filter(d => d.type === 'info').length;

    document.getElementById('today-abnormal-count').textContent = abnormalData.length;
    document.getElementById('temp-abnormal-count').textContent = criticalCount;
    document.getElementById('humidity-abnormal-count').textContent = warningCount;

    // 渲染异常列表
    const abnormalList = document.getElementById('abnormal-list');
    if (abnormalList) {
        renderAbnormalList(abnormalData, abnormalList);
    }
}

// 渲染异常数据列表
function renderAbnormalList(data, container) {
    if (!data || data.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-check-circle"></i>
                <p>暂无异常数据</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    data.forEach(item => {
        const abnormalItem = document.createElement('div');
        abnormalItem.className = `abnormal-item ${item.type}`;

        let typeText = '';
        if (item.type === 'critical') typeText = '严重';
        else if (item.type === 'warning') typeText = '警告';
        else typeText = '提示';

        abnormalItem.innerHTML = `
            <div class="abnormal-icon">
                <i class="fas fa-exclamation-circle"></i>
            </div>
            <div class="abnormal-content">
                <div class="abnormal-title">${item.title} <span class="badge">${typeText}</span></div>
                <div class="abnormal-desc">${item.description}</div>
                <div class="abnormal-meta">
                    <span><i class="fas fa-microchip"></i> ${item.sensor}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${item.region}</span>
                    <span><i class="fas fa-clock"></i> ${item.time}</span>
                </div>
            </div>
            <div class="abnormal-actions">
                <button class="btn-small" onclick="handleAbnormal(${item.id}, 'acknowledge')">
                    <i class="fas fa-check"></i> 确认
                </button>
                <button class="btn-small" onclick="handleAbnormal(${item.id}, 'ignore')">
                    <i class="fas fa-times"></i> 忽略
                </button>
            </div>
        `;

        container.appendChild(abnormalItem);
    });
}

// 加载气候统计
function loadClimateData() {
    const climateData = window.mockMonitorData?.climateData || [
        {
            region: '东山区域',
            date: '2024-12-28',
            avgTemp: 24.5,
            maxTemp: 28.2,
            minTemp: 18.3,
            avgHumidity: 65,
            status: '正常'
        },
        {
            region: '西山区域',
            date: '2024-12-28',
            avgTemp: 22.8,
            maxTemp: 26.5,
            minTemp: 17.2,
            avgHumidity: 68,
            status: '正常'
        },
        {
            region: '南山草场',
            date: '2024-12-28',
            avgTemp: 20.3,
            maxTemp: 24.8,
            minTemp: 15.6,
            avgHumidity: 72,
            status: '注意'
        },
        {
            region: '北湖湿地',
            date: '2024-12-28',
            avgTemp: 18.7,
            maxTemp: 22.4,
            minTemp: 14.2,
            avgHumidity: 75,
            status: '正常'
        }
    ];

    // 渲染气候表格
    const tableBody = document.getElementById('climate-table-body');
    if (tableBody) {
        renderClimateTable(climateData, tableBody);
    }
}

// 渲染气候统计表格
function renderClimateTable(data, container) {
    if (!data || data.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px; color: #999;">
                    <i class="fas fa-database"></i> 暂无气候统计数据
                </td>
            </tr>
        `;
        return;
    }

    container.innerHTML = '';

    data.forEach(item => {
        let statusClass = 'status-online';
        if (item.status === '注意') statusClass = 'status-warning';
        if (item.status === '异常') statusClass = 'status-error';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.region}</td>
            <td>${item.date}</td>
            <td>${item.avgTemp.toFixed(1)}</td>
            <td>${item.maxTemp.toFixed(1)}</td>
            <td>${item.minTemp.toFixed(1)}</td>
            <td>${item.avgHumidity}</td>
            <td><span class="${statusClass}">${item.status}</span></td>
        `;
        container.appendChild(row);
    });
}

// 加载地图传感器
function loadMapSensors() {
    // 地图传感器已经在HTML中静态定义
    // 可以在这里添加动态加载逻辑
}

// 设置自动刷新
function setupAutoRefresh() {
    // 每60秒刷新一次实时数据
    setInterval(() => {
        refreshRealTimeData();
    }, 60000);
}

// 绑定事件监听器
function bindEventListeners() {
    // 时间范围选择变化时显示/隐藏自定义时间范围
    const timeRangeSelect = document.getElementById('time-range-filter');
    if (timeRangeSelect) {
        timeRangeSelect.addEventListener('change', function() {
            const customRange = document.getElementById('custom-time-range');
            if (this.value === 'custom') {
                customRange.style.display = 'flex';
            } else {
                customRange.style.display = 'none';
            }
        });
    }
}

// 切换标签页
function switchTab(tabName) {
    // 隐藏所有标签内容
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));

    // 移除所有标签按钮的激活状态
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // 显示选中的标签内容
    const selectedContent = document.getElementById(`content-${tabName}`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // 激活选中的标签按钮
    const selectedButton = document.getElementById(`tab-${tabName}`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    // 切换快速筛选按钮状态
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));

    const filterBtn = document.querySelector(`.filter-btn[data-type="${tabName}"]`);
    if (filterBtn) {
        filterBtn.classList.add('active');
    }
}

// 快速筛选
function quickFilter(filterType) {
    switchTab(filterType);
}

// 筛选数据
function filterData() {
    showLoading();

    // 模拟筛选延迟
    setTimeout(() => {
        const region = document.getElementById('region-filter').value;
        const sensorType = document.getElementById('sensor-type-filter').value;
        const timeRange = document.getElementById('time-range-filter').value;
        const status = document.getElementById('status-filter').value;

        // 这里应该根据筛选条件重新加载数据
        // 为了简化，我们只是重新加载当前页面的数据
        const currentTab = document.querySelector('.tab-content.active').id.replace('content-', '');

        switch (currentTab) {
            case 'realtime':
                loadSensorData();
                break;
            case 'abnormal':
                loadAbnormalData();
                break;
            case 'climate':
                loadClimateData();
                break;
            case 'map':
                loadMapSensors();
                break;
        }

        showNotification(`已应用筛选条件`, 'success');
        hideLoading();
    }, 800);
}

// 搜索传感器
function searchSensors() {
    const searchTerm = document.getElementById('sensor-search').value.toLowerCase();
    const sensorItems = document.querySelectorAll('.sensor-item');

    sensorItems.forEach(item => {
        const sensorName = item.querySelector('.sensor-name').textContent.toLowerCase();
        const sensorRegion = item.querySelector('.info-value').textContent.toLowerCase();

        if (sensorName.includes(searchTerm) || sensorRegion.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// 传感器排序
function sortSensors(sortBy) {
    const sensorList = document.getElementById('sensor-list');
    const sensors = Array.from(sensorList.children);

    sensors.sort((a, b) => {
        if (sortBy === 'name') {
            const nameA = a.querySelector('.sensor-name').textContent;
            const nameB = b.querySelector('.sensor-name').textContent;
            return nameA.localeCompare(nameB);
        } else if (sortBy === 'status') {
            const statusA = a.querySelector('.sensor-status').textContent;
            const statusB = b.querySelector('.sensor-status').textContent;
            return statusA.localeCompare(statusB);
        }
        return 0;
    });

    // 清空并重新添加排序后的传感器
    sensorList.innerHTML = '';
    sensors.forEach(sensor => sensorList.appendChild(sensor));

    showNotification(`已按${sortBy === 'name' ? '名称' : '状态'}排序`, 'success');
}

// 查看传感器详情
function viewSensorDetails(sensorId) {
    showLoading();

    setTimeout(() => {
        // 模拟获取传感器详情
        const sensorDetails = {
            id: sensorId,
            name: `传感器 #${sensorId}`,
            type: '温度传感器',
            model: 'TH-2024',
            manufacturer: '华为技术有限公司',
            installDate: '2023-05-15',
            warrantyUntil: '2025-05-15',
            location: '东山区域 A区监测点',
            coordinates: 'N39.9042, E116.4074',
            lastCalibration: '2024-06-20',
            calibrationDue: '2025-06-20',
            recentReadings: [
                { time: '14:30', value: '24.5℃' },
                { time: '14:00', value: '24.2℃' },
                { time: '13:30', value: '23.8℃' },
                { time: '13:00', value: '23.5℃' },
                { time: '12:30', value: '24.0℃' }
            ]
        };

        const modalBody = document.getElementById('modal-body');
        modalBody.innerHTML = `
            <div class="sensor-details">
                <div class="detail-section">
                    <h3><i class="fas fa-info-circle"></i> 基本信息</h3>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">传感器名称</span>
                            <span class="detail-value">${sensorDetails.name}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">传感器类型</span>
                            <span class="detail-value">${sensorDetails.type}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">设备型号</span>
                            <span class="detail-value">${sensorDetails.model}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">生产厂商</span>
                            <span class="detail-value">${sensorDetails.manufacturer}</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-map-marker-alt"></i> 位置信息</h3>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">安装区域</span>
                            <span class="detail-value">${sensorDetails.location}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">经纬度</span>
                            <span class="detail-value">${sensorDetails.coordinates}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">安装日期</span>
                            <span class="detail-value">${sensorDetails.installDate}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">质保期限</span>
                            <span class="detail-value">${sensorDetails.warrantyUntil}</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-history"></i> 维护信息</h3>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">上次校准</span>
                            <span class="detail-value">${sensorDetails.lastCalibration}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">下次校准</span>
                            <span class="detail-value">${sensorDetails.calibrationDue}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">当前状态</span>
                            <span class="detail-value status-online">在线</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">电池电量</span>
                            <span class="detail-value">85%</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-chart-line"></i> 最近读数</h3>
                    <div class="recent-readings">
                        ${sensorDetails.recentReadings.map(reading => `
                            <div class="reading-item">
                                <span class="reading-time">${reading.time}</span>
                                <span class="reading-value">${reading.value}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // 显示模态框
        document.getElementById('data-detail-modal').classList.add('active');
        document.body.style.overflow = 'hidden';

        hideLoading();
    }, 500);
}

// 查看传感器图表
function viewSensorChart(sensorId) {
    alert(`打开传感器 #${sensorId} 的历史数据图表\n\n这个功能将展示该传感器的历史数据趋势图。`);
}

// 处理异常数据
function handleAbnormal(abnormalId, action) {
    showLoading();

    setTimeout(() => {
        const abnormalItems = document.querySelectorAll('.abnormal-item');
        abnormalItems.forEach(item => {
            // 找到对应的异常项
            if (item.querySelector('.btn-small')?.onclick?.toString().includes(abnormalId)) {
                if (action === 'acknowledge') {
                    item.style.opacity = '0.6';
                    item.querySelector('.abnormal-actions').innerHTML = `
                        <span class="status-online" style="padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-check"></i> 已确认
                        </span>
                    `;
                    showNotification(`异常 #${abnormalId} 已确认`, 'success');
                } else if (action === 'ignore') {
                    item.style.opacity = '0.4';
                    item.querySelector('.abnormal-actions').innerHTML = `
                        <span class="status-offline" style="padding: 5px 10px; border-radius: 4px;">
                            <i class="fas fa-times"></i> 已忽略
                        </span>
                    `;
                    showNotification(`异常 #${abnormalId} 已忽略`, 'warning');
                }
            }
        });

        hideLoading();
    }, 500);
}

// 标记所有异常为已读
function markAllAsRead() {
    showLoading();

    setTimeout(() => {
        const abnormalItems = document.querySelectorAll('.abnormal-item');
        abnormalItems.forEach(item => {
            item.style.opacity = '0.6';
            const actions = item.querySelector('.abnormal-actions');
            if (actions) {
                actions.innerHTML = `
                    <span class="status-online" style="padding: 5px 10px; border-radius: 4px;">
                        <i class="fas fa-check"></i> 已确认
                    </span>
                `;
            }
        });

        showNotification('所有异常已标记为已读', 'success');
        hideLoading();
    }, 800);
}

// 刷新实时数据
function refreshRealTimeData() {
    // 更新当前值
    const currentTemp = document.getElementById('current-temperature');
    const currentHumidity = document.getElementById('current-humidity');
    const currentAqi = document.getElementById('current-aqi');

    if (currentTemp) {
        const newTemp = (24.5 + (Math.random() * 2 - 1)).toFixed(1);
        currentTemp.textContent = newTemp;
    }

    if (currentHumidity) {
        const newHumidity = Math.max(40, Math.min(80, 65 + (Math.random() * 10 - 5)));
        currentHumidity.textContent = Math.round(newHumidity);
    }

    if (currentAqi) {
        const newAqi = Math.max(20, Math.min(60, 45 + (Math.random() * 20 - 10)));
        currentAqi.textContent = Math.round(newAqi);
    }

    // 更新图表数据
    if (window.temperatureChart) {
        const newData = window.temperatureChart.data.datasets[0].data.map(value =>
            value + (Math.random() * 1 - 0.5)
        );
        window.temperatureChart.data.datasets[0].data = newData;
        window.temperatureChart.update('none');
    }

    if (window.humidityChart) {
        const newData = window.humidityChart.data.datasets[0].data.map(value =>
            Math.max(40, Math.min(80, value + (Math.random() * 4 - 2)))
        );
        window.humidityChart.data.datasets[0].data = newData;
        window.humidityChart.update('none');
    }
}

// 导出数据
function exportData() {
    showLoading();

    setTimeout(() => {
        hideLoading();
        showNotification('数据导出成功！文件已保存到下载目录', 'success');
    }, 1500);
}

// 导出异常数据
function exportAbnormalData() {
    showLoading();

    setTimeout(() => {
        hideLoading();
        showNotification('异常数据导出成功！', 'success');
    }, 1500);
}

// 导出气候数据
function exportClimateData() {
    showLoading();

    setTimeout(() => {
        hideLoading();
        showNotification('气候数据导出成功！', 'success');
    }, 1500);
}

// 刷新数据
function refreshData() {
    showLoading();

    setTimeout(() => {
        loadInitialData();
        showNotification('数据刷新成功！', 'success');
    }, 1000);
}

// 切换传感器图层
function toggleSensorLayer(layer) {
    const markers = document.querySelectorAll('.sensor-marker');

    markers.forEach(marker => {
        const markerIcon = marker.querySelector('.marker-icon');
        if (layer === 'all') {
            marker.style.display = 'block';
            markerIcon.classList.add('active');
        } else if (markerIcon.classList.contains(layer)) {
            marker.style.display = 'block';
            markerIcon.classList.add('active');
        } else {
            marker.style.display = 'none';
            markerIcon.classList.remove('active');
        }
    });

    showNotification(`已显示${layer === 'all' ? '全部' : layer}传感器`, 'success');
}

// 刷新地图
function refreshMap() {
    showLoading();

    setTimeout(() => {
        hideLoading();
        showNotification('地图数据已刷新', 'success');
    }, 800);
}

// 查看传感器历史
function viewSensorHistory() {
    alert('打开传感器历史数据页面\n\n这个功能将展示传感器的详细历史记录和趋势分析。');
}

// 关闭模态框
function closeModal() {
    document.getElementById('data-detail-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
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

// 为页面添加CSS动画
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
    
    .empty-state {
        text-align: center;
        padding: 40px 20px;
        color: #999;
    }
    
    .empty-state i {
        font-size: 48px;
        margin-bottom: 15px;
        color: #a5d6a7;
    }
    
    .sensor-details {
        display: flex;
        flex-direction: column;
        gap: 25px;
    }
    
    .detail-section h3 {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #333;
        margin-bottom: 15px;
        font-size: 18px;
    }
    
    .detail-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
    }
    
    .detail-item {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    
    .detail-label {
        font-size: 13px;
        color: #666;
    }
    
    .detail-value {
        font-size: 15px;
        color: #333;
        font-weight: 500;
    }
    
    .recent-readings {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: #f8fafc;
        padding: 15px;
        border-radius: 10px;
    }
    
    .reading-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 12px;
        background: white;
        border-radius: 6px;
    }
    
    .reading-time {
        color: #666;
        font-size: 14px;
    }
    
    .reading-value {
        font-weight: 600;
        color: #333;
    }
    
    .badge {
        display: inline-block;
        padding: 3px 8px;
        background: rgba(231, 76, 60, 0.1);
        color: #e74c3c;
        border-radius: 4px;
        font-size: 12px;
        margin-left: 8px;
    }
`;
document.head.appendChild(style);