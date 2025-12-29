// 环境监测模拟数据
const mockMonitorData = {
    // 传感器数据（对应API中的v_monitor_realtime视图）
    sensors: [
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
            battery: 85,
            signal: '良好',
            installDate: '2023-05-15'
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
            battery: 92,
            signal: '良好',
            installDate: '2023-05-15'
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
            battery: 78,
            signal: '一般',
            installDate: '2023-06-20'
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
            battery: 45,
            signal: '弱',
            installDate: '2023-07-10'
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
            battery: 32,
            signal: '差',
            installDate: '2023-08-05'
        },
        {
            id: 6,
            name: '空气质量传感器 #001',
            type: 'air',
            region: '东山区域',
            location: '中心监测点',
            value: 45,
            unit: 'AQI',
            status: 'online',
            lastUpdate: '2024-12-28 14:28:00',
            battery: 88,
            signal: '良好',
            installDate: '2023-09-12'
        }
    ],

    // 异常数据（对应API中的v_monitor_abnormal视图）
    abnormalData: [
        {
            id: 1,
            type: 'critical',
            title: '温度异常升高',
            description: '传感器 #001 检测到温度突升至38.5℃，超过阈值35.0℃',
            sensor: '温度传感器 #001',
            region: '东山区域',
            time: '2024-12-28 14:30:00',
            value: '38.5℃',
            threshold: '35.0℃',
            status: 'unread',
            level: '严重'
        },
        {
            id: 2,
            type: 'warning',
            title: '湿度低于阈值',
            description: '传感器 #002 湿度持续低于20%，可能引发旱情',
            sensor: '湿度传感器 #002',
            region: '北湖湿地',
            time: '2024-12-28 13:45:00',
            value: '18%',
            threshold: '20%',
            status: 'unread',
            level: '警告'
        },
        {
            id: 3,
            type: 'info',
            title: '设备离线',
            description: '摄像头 #001 已离线4小时，请检查网络连接或设备状态',
            sensor: '摄像头 #001',
            region: '南山草场',
            time: '2024-12-28 10:15:00',
            value: '离线',
            threshold: '在线',
            status: 'read',
            level: '提示'
        },
        {
            id: 4,
            type: 'warning',
            title: '信号强度弱',
            description: '传感器 #005 信号强度持续偏低，可能影响数据准确性',
            sensor: '湿度传感器 #002',
            region: '北湖湿地',
            time: '2024-12-28 12:20:00',
            value: '信号差',
            threshold: '信号良好',
            status: 'unread',
            level: '警告'
        }
    ],

    // 区域气候数据（对应API中的v_region_avg_climate视图）
    climateData: [
        {
            region: '东山区域',
            date: '2024-12-28',
            avgTemp: 24.5,
            maxTemp: 28.2,
            minTemp: 18.3,
            avgHumidity: 65,
            avgWind: 2.5,
            rainfall: 0,
            sunshine: 8.2,
            status: '正常'
        },
        {
            region: '西山区域',
            date: '2024-12-28',
            avgTemp: 22.8,
            maxTemp: 26.5,
            minTemp: 17.2,
            avgHumidity: 68,
            avgWind: 3.1,
            rainfall: 0.5,
            sunshine: 7.8,
            status: '正常'
        },
        {
            region: '南山草场',
            date: '2024-12-28',
            avgTemp: 20.3,
            maxTemp: 24.8,
            minTemp: 15.6,
            avgHumidity: 72,
            avgWind: 4.2,
            rainfall: 1.2,
            sunshine: 6.5,
            status: '注意'
        },
        {
            region: '北湖湿地',
            date: '2024-12-28',
            avgTemp: 18.7,
            maxTemp: 22.4,
            minTemp: 14.2,
            avgHumidity: 75,
            avgWind: 1.8,
            rainfall: 2.5,
            sunshine: 5.8,
            status: '正常'
        }
    ],

    // 地图传感器数据
    mapSensors: [
        {
            id: 1,
            name: '传感器 #001',
            type: 'temperature',
            region: '东山区域',
            lat: 39.9042,
            lng: 116.4074,
            value: 24.5,
            status: 'online',
            lastUpdate: '14:30'
        },
        {
            id: 2,
            name: '传感器 #002',
            type: 'humidity',
            region: '东山区域',
            lat: 39.9025,
            lng: 116.4102,
            value: 65,
            status: 'online',
            lastUpdate: '14:30'
        },
        {
            id: 3,
            name: '摄像头 #001',
            type: 'camera',
            region: '南山草场',
            lat: 39.9083,
            lng: 116.3987,
            value: '在线',
            status: 'offline',
            lastUpdate: '10:15'
        }
    ]
};

// 模拟API调用函数
function fetchRealtimeData(regionId = 'all', sensorType = 'all') {
    return new Promise((resolve) => {
        setTimeout(() => {
            let filteredSensors = [...mockMonitorData.sensors];

            if (regionId !== 'all') {
                filteredSensors = filteredSensors.filter(sensor =>
                    sensor.region.includes(getRegionName(regionId))
                );
            }

            if (sensorType !== 'all') {
                filteredSensors = filteredSensors.filter(sensor =>
                    sensor.type === sensorType
                );
            }

            resolve({
                code: 200,
                data: filteredSensors
            });
        }, 500);
    });
}

function fetchAbnormalData(status = 'all') {
    return new Promise((resolve) => {
        setTimeout(() => {
            let filteredData = [...mockMonitorData.abnormalData];

            if (status !== 'all') {
                filteredData = filteredData.filter(item =>
                    item.status === status
                );
            }

            resolve({
                code: 200,
                data: filteredData
            });
        }, 500);
    });
}

function fetchClimateData(regionId = 'all', period = 'daily') {
    return new Promise((resolve) => {
        setTimeout(() => {
            let filteredData = [...mockMonitorData.climateData];

            if (regionId !== 'all') {
                const regionName = getRegionName(regionId);
                filteredData = filteredData.filter(item =>
                    item.region === regionName
                );
            }

            resolve({
                code: 200,
                data: filteredData
            });
        }, 600);
    });
}

// 辅助函数：根据ID获取区域名称
function getRegionName(regionId) {
    const regionMap = {
        1: '东山区域',
        2: '西山区域',
        3: '南山草场',
        4: '北湖湿地'
    };
    return regionMap[regionId] || '未知区域';
}

// 导出到全局作用域
window.mockMonitorData = mockMonitorData;
window.fetchRealtimeData = fetchRealtimeData;
window.fetchAbnormalData = fetchAbnormalData;
window.fetchClimateData = fetchClimateData;