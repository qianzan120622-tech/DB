// 仪表板模拟数据
const mockDashboardData = {
    // 统计卡片数据
    stats: {
        sensor_total: 156,
        sensor_online: 142,
        warning_today: 23,
        warning_pending: 8,
        device_total: 89,
        device_fault: 3,
        resource_total: 25480,
        tree_count: 15600
    },

    // 预警数据
    warnings: [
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
        },
        {
            id: 4,
            type: 'critical',
            title: '发现病虫害迹象',
            description: '北区松树林检测到松毛虫活动痕迹',
            time: '2小时前',
            region: '北湖湿地'
        }
    ],

    // 区域数据
    regions: [
        { id: 1, name: '东山区域', sensor_count: 15, status: 'online' },
        { id: 2, name: '西山区域', sensor_count: 8, status: 'warning' },
        { id: 3, name: '南山草场', sensor_count: 12, status: 'online' },
        { id: 4, name: '北湖湿地', sensor_count: 6, status: 'offline' }
    ],

    // 设备状态数据
    device_stats: {
        online: 142,
        offline: 8,
        fault: 6
    },

    // 监测数据
    monitoring: {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
        temperature: [18.5, 16.2, 22.8, 28.5, 26.3, 23.1, 21.4],
        humidity: [75, 78, 65, 58, 62, 68, 72]
    },

    // 最近活动
    activities: [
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
    ],

    // 分析结果数据（对应API文档中的5条复杂SQL）
    analysis_results: {
        // 1. 区域灾害透视矩阵
        risk_matrix: [
            { region: '长白山A区', fire: 5, drought: 0, pest: 2, total: 7 },
            { region: '松花湖林场', fire: 1, drought: 3, pest: 0, total: 4 }
        ],

        // 2. 设备温度滑动平均
        device_moving_avg: [
            { time: '10:00', raw: 24.5, avg: 24.2 },
            { time: '10:05', raw: 28.0, avg: 25.1 }
        ],

        // 3. 僵尸设备排查
        zombie_devices: [
            { id: 102, name: '传感器-A01', region: '东林区', last_active: '2024-12-20' }
        ],

        // 4. 护林员绩效排行
        ranger_rank: [
            { name: '张三', region: 'A区', handle_count: 15, rank: 1 },
            { name: '李四', region: 'A区', handle_count: 12, rank: 2 }
        ],

        // 5. 资源增长环比
        resource_growth: [
            { month: '2024-12', added: 500, prev_added: 400, growth_rate: '25%' }
        ]
    }
};

// 模拟API调用函数
function fetchDashboardData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                code: 200,
                data: {
                    summary: {
                        sensor_count: mockDashboardData.stats.sensor_total,
                        online_sensors: mockDashboardData.stats.sensor_online,
                        warning_count: mockDashboardData.stats.warning_today,
                        pending_warnings: mockDashboardData.stats.warning_pending,
                        device_count: mockDashboardData.stats.device_total,
                        fault_devices: mockDashboardData.stats.device_fault
                    },
                    recent_warnings: mockDashboardData.warnings,
                    sensor_status_distribution: mockDashboardData.device_stats,
                    warning_type_distribution: {
                        fire: 12,
                        drought: 7,
                        pest: 4
                    }
                }
            });
        }, 500);
    });
}

function fetchWarningData(status = 'pending', page = 1, pageSize = 5) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const filteredWarnings = mockDashboardData.warnings
                .filter(w => status === 'all' || w.type === status)
                .slice((page - 1) * pageSize, page * pageSize);

            resolve({
                code: 200,
                data: {
                    total: mockDashboardData.warnings.length,
                    page: page,
                    page_size: pageSize,
                    warnings: filteredWarnings
                }
            });
        }, 500);
    });
}

function fetchAnalysisData(type) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = mockDashboardData.analysis_results[type] || [];
            resolve({
                code: 200,
                data: result
            });
        }, 800);
    });
}

// 导出到全局作用域
window.mockDashboardData = mockDashboardData;
window.fetchDashboardData = fetchDashboardData;
window.fetchWarningData = fetchWarningData;
window.fetchAnalysisData = fetchAnalysisData;