// 模拟数据库 - 用户数据
const mockDatabase = {
    users: [
        {
            id: 1,
            username: "admin",
            password: "Admin123",
            role: "admin",
            real_name: "系统管理员",
            avatar: "", // 改为空字符串，避免请求不存在的图片
            email: "admin@forestry.com",
            region_id: null,
            created_at: "2024-01-01",
            theme: "default",
            signature: "守护每一片绿色"
        },
        {
            id: 2,
            username: "ranger_zhang",
            password: "Ranger123",
            role: "ranger",
            real_name: "张三",
            avatar: "", // 改为空字符串
            email: "zhangsan@forestry.com",
            region_id: 1,
            created_at: "2024-02-15",
            theme: "blue",
            signature: "东林区护林员"
        },
        {
            id: 3,
            username: "ranger_li",
            password: "Ranger123",
            role: "ranger",
            real_name: "李四",
            avatar: "", // 改为空字符串
            email: "lisi@forestry.com",
            region_id: 2,
            created_at: "2024-03-20",
            theme: "green",
            signature: "西山区域负责人"
        },
        {
            id: 4,
            username: "data_wang",
            password: "Data123456",
            role: "data_admin",
            real_name: "王五",
            avatar: "", // 改为空字符串
            email: "wangwu@forestry.com",
            region_id: null,
            created_at: "2024-04-10",
            theme: "dark",
            signature: "数据分析专员"
        },
        {
            id: 5,
            username: "public_user",
            password: "Public123",
            role: "public",
            real_name: "赵六",
            avatar: "", // 改为空字符串
            email: "zhaoliu@example.com",
            region_id: null,
            created_at: "2024-05-01",
            theme: "light",
            signature: "热爱自然的市民"
        }
    ],

    regions: [
        { id: 1, name: "东林区", type: "forest", parent_id: null },
        { id: 2, name: "西山区域", type: "forest", parent_id: null },
        { id: 3, name: "南山草场", type: "grassland", parent_id: null },
        { id: 4, name: "北湖湿地", type: "wetland", parent_id: null }
    ],

    onlineUsers: new Set([1, 2, 5]),
    loginAttempts: {},
    tokens: {},
    currentSession: null
};

// 移除头像文件路径引用，将原路径改为空字符串
const ROLE_MAP = {
    'admin': '系统管理员',
    'ranger': '护林员',
    'data_admin': '数据管理员',
    'public': '公众用户'
};

const REGION_MAP = {
    1: '东林区',
    2: '西山区域',
    3: '南山草场',
    4: '北湖湿地'
};

const VALIDATION_RULES = {
    username: {
        regex: /^[a-zA-Z0-9_]{3,20}$/,
        message: '用户名必须是3-20位的字母、数字或下划线'
    },
    password: {
        regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,20}$/,
        message: '密码必须8-20位，包含大小写字母和数字'
    },
    email: {
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: '请输入有效的邮箱地址'
    }
};

function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 10;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/\d/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return Math.min(strength, 100);
}

function generateToken(userId) {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
        userId: userId,
        exp: Date.now() + 2 * 60 * 60 * 1000,
        iat: Date.now()
    }));
    const signature = btoa('mock-signature-for-course-project');
    return `${header}.${payload}.${signature}`;
}

function verifyToken(token) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return null;
        const payload = JSON.parse(atob(parts[1]));
        if (payload.exp < Date.now()) return null;
        return payload.userId;
    } catch (error) {
        return null;
    }
}

function createApiResponse(code, message, data = null) {
    return {
        code: code,
        message: message,
        data: data,
        timestamp: new Date().toISOString()
    };
}

function mockLogin(username, password) {
    const attemptKey = username;
    if (!mockDatabase.loginAttempts[attemptKey]) {
        mockDatabase.loginAttempts[attemptKey] = {
            count: 0,
            lastAttempt: null,
            locked: false
        };
    }

    const attempt = mockDatabase.loginAttempts[attemptKey];
    if (attempt.locked && attempt.lastAttempt) {
        const lockTime = 15 * 60 * 1000;
        if (Date.now() - attempt.lastAttempt < lockTime) {
            const remainingMinutes = Math.ceil((lockTime - (Date.now() - attempt.lastAttempt)) / 60000);
            return createApiResponse(403, `账户被锁定，请在${remainingMinutes}分钟后重试`);
        } else {
            attempt.locked = false;
            attempt.count = 0;
        }
    }

    const user = mockDatabase.users.find(u => u.username === username);
    if (!user) {
        attempt.count++;
        attempt.lastAttempt = Date.now();
        if (attempt.count >= 5) {
            attempt.locked = true;
            return createApiResponse(403, '用户名或密码错误，账户已被锁定15分钟');
        }
        return createApiResponse(401, '用户名或密码错误');
    }

    if (user.password !== password) {
        attempt.count++;
        attempt.lastAttempt = Date.now();
        if (attempt.count >= 5) {
            attempt.locked = true;
            return createApiResponse(403, '用户名或密码错误，账户已被锁定15分钟');
        }
        return createApiResponse(401, '用户名或密码错误');
    }

    attempt.count = 0;
    attempt.locked = false;
    mockDatabase.onlineUsers.add(user.id);

    const token = generateToken(user.id);
    mockDatabase.tokens[token] = {
        userId: user.id,
        createdAt: Date.now()
    };

    let regionName = null;
    if (user.region_id && REGION_MAP[user.region_id]) {
        regionName = REGION_MAP[user.region_id];
    }

    const userInfo = {
        id: user.id,
        username: user.username,
        role: user.role,
        role_name: ROLE_MAP[user.role],
        real_name: user.real_name,
        avatar: user.avatar,
        email: user.email,
        region_id: user.region_id,
        region_name: regionName,
        theme: user.theme,
        signature: user.signature,
        created_at: user.created_at
    };

    return createApiResponse(200, '登录成功', {
        token: token,
        user: userInfo
    });
}

function mockRegister(userData) {
    const existingUser = mockDatabase.users.find(u => u.username === userData.username);
    if (existingUser) {
        return createApiResponse(400, '用户名已存在');
    }

    if (userData.email) {
        const existingEmail = mockDatabase.users.find(u => u.email === userData.email);
        if (existingEmail) {
            return createApiResponse(400, '邮箱已被注册');
        }
    }

    const newUser = {
        id: mockDatabase.users.length + 1,
        username: userData.username,
        password: userData.password,
        role: userData.role || 'public',
        real_name: userData.real_name || userData.username,
        avatar: '', // 新用户头像为空
        email: userData.email || '',
        region_id: null,
        created_at: new Date().toISOString().split('T')[0],
        theme: 'default',
        signature: '新用户'
    };

    mockDatabase.users.push(newUser);

    if (userData.role === 'ranger') {
        const randomRegion = mockDatabase.regions[Math.floor(Math.random() * mockDatabase.regions.length)];
        newUser.region_id = randomRegion.id;
    }

    return createApiResponse(200, '注册成功', {
        user_id: newUser.id,
        username: newUser.username,
        role: newUser.role,
        role_name: ROLE_MAP[newUser.role],
        region_id: newUser.region_id,
        region_name: newUser.region_id ? REGION_MAP[newUser.region_id] : null
    });
}

function mockVisitorLogin() {
    const visitorUser = {
        id: 999,
        username: 'visitor',
        role: 'public',
        role_name: '访客用户',
        real_name: '访客',
        avatar: '', // 访客头像为空
        email: '',
        region_id: null,
        theme: 'light',
        signature: '临时访客，仅可查看公开信息',
        created_at: new Date().toISOString().split('T')[0]
    };

    const token = generateToken(visitorUser.id);
    mockDatabase.tokens[token] = {
        userId: visitorUser.id,
        createdAt: Date.now()
    };

    mockDatabase.onlineUsers.add(visitorUser.id);

    return createApiResponse(200, '访客登录成功', {
        token: token,
        user: visitorUser
    });
}

function getOnlineCount() {
    return mockDatabase.onlineUsers.size;
}

function mockLogout(token) {
    if (token && mockDatabase.tokens[token]) {
        const userId = verifyToken(token);
        if (userId) {
            mockDatabase.onlineUsers.delete(userId);
        }
        delete mockDatabase.tokens[token];
    }
    return createApiResponse(200, '登出成功');
}

function updateOnlineCount() {
    const count = getOnlineCount();
    const countElement = document.getElementById('online-count');
    if (countElement) {
        const currentCount = parseInt(countElement.textContent) || 0;
        let step = 1;
        if (Math.abs(count - currentCount) > 10) {
            step = 5;
        }

        const interval = setInterval(() => {
            if (currentCount < count) {
                countElement.textContent = Math.min(currentCount + step, count);
                if (parseInt(countElement.textContent) >= count) {
                    clearInterval(interval);
                }
            } else if (currentCount > count) {
                countElement.textContent = Math.max(currentCount - step, count);
                if (parseInt(countElement.textContent) <= count) {
                    clearInterval(interval);
                }
            } else {
                clearInterval(interval);
            }
        }, 50);
    }
}

window.mockDatabase = mockDatabase;
window.mockLogin = mockLogin;
window.mockRegister = mockRegister;
window.mockVisitorLogin = mockVisitorLogin;
window.getOnlineCount = getOnlineCount;
window.mockLogout = mockLogout;
window.checkPasswordStrength = checkPasswordStrength;
window.VALIDATION_RULES = VALIDATION_RULES;
window.updateOnlineCount = updateOnlineCount;

document.addEventListener('DOMContentLoaded', function() {
    setInterval(() => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const currentSize = mockDatabase.onlineUsers.size;
        const newSize = Math.max(1, Math.min(100, currentSize + change));

        if (newSize > currentSize) {
            mockDatabase.onlineUsers.add(Math.floor(Math.random() * 1000) + 1000);
        } else if (newSize < currentSize && currentSize > 1) {
            const idToRemove = Array.from(mockDatabase.onlineUsers)[Math.floor(Math.random() * currentSize)];
            mockDatabase.onlineUsers.delete(idToRemove);
        }

        updateOnlineCount();
    }, 5000);

    updateOnlineCount();
});