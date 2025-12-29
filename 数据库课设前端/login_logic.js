// 表单切换功能
function switchTab(tabName) {
    // 切换标签按钮
    document.getElementById('login-tab').classList.toggle('active', tabName === 'login');
    document.getElementById('register-tab').classList.toggle('active', tabName === 'register');

    // 切换表单内容
    document.getElementById('login-form').classList.toggle('active', tabName === 'login');
    document.getElementById('register-form').classList.toggle('active', tabName === 'register');

    // 清空所有错误消息
    clearAllErrors();
    clearMessages();
}

// 显示/隐藏密码
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// 显示错误消息
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';

        // 添加输入框错误样式
        const inputId = elementId.replace('-error', '');
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.add('invalid');
            input.classList.remove('valid');
        }
    }
}

// 清除错误消息
function clearError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = '';
        element.style.display = 'none';

        // 移除输入框错误样式
        const inputId = elementId.replace('-error', '');
        const input = document.getElementById(inputId);
        if (input) {
            input.classList.remove('invalid');
        }
    }
}

// 显示成功消息
function showSuccess(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.classList.add('valid');
        input.classList.remove('invalid');
    }
}

// 清空所有错误消息
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });

    // 移除所有输入框样式
    const inputs = document.querySelectorAll('.input-with-icon input, .input-with-icon select');
    inputs.forEach(input => {
        input.classList.remove('invalid', 'valid');
    });
}

// 清空消息
function clearMessages() {
    const messages = ['login-message', 'register-message'];
    messages.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
            element.className = id;
        }
    });
}

// 显示消息
function showMessage(elementId, message, type = 'info') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        element.classList.add(type);

        // 自动隐藏消息
        if (type === 'success') {
            setTimeout(() => {
                element.style.display = 'none';
                element.classList.remove(type);
            }, 3000);
        }
    }
}

// 密码强度检测
function updatePasswordStrength(password) {
    const strengthBar = document.getElementById('password-strength-bar');
    const strengthText = document.getElementById('password-strength-text');

    if (!strengthBar || !strengthText) return;

    const strength = checkPasswordStrength(password);

    // 更新进度条
    strengthBar.style.width = strength + '%';

    // 根据强度设置颜色和文本
    if (strength < 30) {
        strengthBar.style.backgroundColor = '#f44336';
        strengthText.textContent = '弱';
        strengthText.style.color = '#f44336';
    } else if (strength < 60) {
        strengthBar.style.backgroundColor = '#ff9800';
        strengthText.textContent = '中';
        strengthText.style.color = '#ff9800';
    } else if (strength < 80) {
        strengthBar.style.backgroundColor = '#4caf50';
        strengthText.textContent = '强';
        strengthText.style.color = '#4caf50';
    } else {
        strengthBar.style.backgroundColor = '#2e7d32';
        strengthText.textContent = '很强';
        strengthText.style.color = '#2e7d32';
    }
}

// 输入验证
function validateInput(inputId, type) {
    const input = document.getElementById(inputId);
    const errorId = inputId + '-error';
    const value = input.value.trim();

    if (!value && type !== 'email') {
        showError(errorId, '此项为必填项');
        return false;
    }

    const rules = VALIDATION_RULES[type];
    if (rules && !rules.regex.test(value)) {
        showError(errorId, rules.message);
        return false;
    }

    // 特殊验证
    if (type === 'username') {
        // 检查用户名是否已存在
        const existingUser = mockDatabase.users.find(u => u.username === value);
        if (existingUser && inputId === 'register-username') {
            showError(errorId, '用户名已存在');
            return false;
        }
    } else if (type === 'email' && value) {
        if (!VALIDATION_RULES.email.regex.test(value)) {
            showError(errorId, '请输入有效的邮箱地址');
            return false;
        }
    }

    clearError(errorId);
    showSuccess(inputId);
    return true;
}

// 验证确认密码
function validateConfirmPassword() {
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('confirm-password').value;
    const errorId = 'confirm-password-error';

    if (password !== confirm) {
        showError(errorId, '两次输入的密码不一致');
        return false;
    }

    clearError(errorId);
    showSuccess('confirm-password');
    return true;
}

// 验证角色选择
function validateRole() {
    const role = document.getElementById('user-role').value;
    const errorId = 'role-error';

    if (!role) {
        showError(errorId, '请选择用户角色');
        return false;
    }

    clearError(errorId);
    showSuccess('user-role');
    return true;
}

// 显示模态框
function showTerms() {
    const modal = document.getElementById('terms-modal');
    modal.classList.add('show');

    // 阻止背景滚动
    document.body.style.overflow = 'hidden';
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('terms-modal');
    modal.classList.remove('show');

    // 恢复背景滚动
    document.body.style.overflow = 'auto';
}

// 同意协议
function agreeTerms() {
    document.getElementById('agree-terms').checked = true;
    closeModal();
    showMessage('register-message', '已同意用户协议', 'success');
}

// 表单提交处理 - 登录
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    clearAllErrors();
    clearMessages();

    // 验证输入
    const usernameValid = validateInput('login-username', 'username');
    const passwordValid = validateInput('login-password', 'password');

    if (!usernameValid || !passwordValid) {
        showMessage('login-message', '请修正表单错误', 'error');
        return;
    }

    // 获取表单数据
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    // 显示加载状态
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div>';
    submitBtn.disabled = true;

    // 模拟API调用延迟
    setTimeout(() => {
        // 调用模拟登录
        const result = mockLogin(username, password);

        // 恢复按钮状态
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        if (result.code === 200) {
            showMessage('login-message', '登录成功！正在跳转...', 'success');

            // 保存用户信息到localStorage
            localStorage.setItem('forestry_token', result.data.token);
            localStorage.setItem('forestry_user', JSON.stringify(result.data.user));
            localStorage.setItem('forestry_remember', document.getElementById('remember-me').checked);

            // 2秒后跳转到主页面
            setTimeout(() => {
                window.location.href = 'dashboard.html'; // 假设跳转到仪表板页面
            }, 2000);
        } else {
            showMessage('login-message', result.message, 'error');
        }
    }, 1500);
});

// 表单提交处理 - 注册
document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault();

    clearAllErrors();
    clearMessages();

    // 验证所有输入
    const validations = [
        validateInput('register-username', 'username'),
        validateInput('register-password', 'password'),
        validateConfirmPassword(),
        validateRole()
    ];

    // 验证邮箱（可选）
    const email = document.getElementById('email').value;
    if (email) {
        validations.push(validateInput('email', 'email'));
    }

    // 验证协议
    const agreeTerms = document.getElementById('agree-terms').checked;
    if (!agreeTerms) {
        showMessage('register-message', '请同意用户协议', 'error');
        return;
    }

    if (validations.some(v => !v)) {
        showMessage('register-message', '请修正表单错误', 'error');
        return;
    }

    // 获取表单数据
    const userData = {
        username: document.getElementById('register-username').value,
        password: document.getElementById('register-password').value,
        role: document.getElementById('user-role').value,
        email: email
    };

    // 显示加载状态
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div>';
    submitBtn.disabled = true;

    // 模拟API调用延迟
    setTimeout(() => {
        // 调用模拟注册
        const result = mockRegister(userData);

        // 恢复按钮状态
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        if (result.code === 200) {
            showMessage('register-message', '注册成功！3秒后返回登录页...', 'success');

            // 3秒后切换到登录页
            setTimeout(() => {
                // 自动填充登录表单
                document.getElementById('login-username').value = userData.username;
                document.getElementById('login-password').value = '';
                switchTab('login');

                // 显示注册成功的提示
                showMessage('login-message', '注册成功！请输入密码登录', 'success');
            }, 3000);
        } else {
            showMessage('register-message', result.message, 'error');
        }
    }, 1500);
});

// 访客登录
function loginAsVisitor() {
    clearAllErrors();
    clearMessages();

    showMessage('login-message', '正在以访客身份登录...', 'success');

    // 模拟API调用延迟
    setTimeout(() => {
        const result = mockVisitorLogin();

        if (result.code === 200) {
            showMessage('login-message', '访客登录成功！正在跳转...', 'success');

            // 保存访客信息到localStorage
            localStorage.setItem('forestry_token', result.data.token);
            localStorage.setItem('forestry_user', JSON.stringify(result.data.user));
            localStorage.setItem('forestry_guest', 'true');

            // 2秒后跳转到主页面（但有权限限制）
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        } else {
            showMessage('login-message', '访客登录失败，请重试', 'error');
        }
    }, 1000);
}

// 实时验证
document.getElementById('register-password').addEventListener('input', function(e) {
    const password = e.target.value;
    updatePasswordStrength(password);

    if (password.length > 0) {
        validateInput('register-password', 'password');
    } else {
        clearError('register-password-error');
    }

    // 同时验证确认密码
    const confirm = document.getElementById('confirm-password').value;
    if (confirm.length > 0) {
        validateConfirmPassword();
    }
});

document.getElementById('confirm-password').addEventListener('input', function() {
    validateConfirmPassword();
});

// 输入框失去焦点时验证
const inputsToValidate = [
    { id: 'login-username', type: 'username' },
    { id: 'login-password', type: 'password' },
    { id: 'register-username', type: 'username' },
    { id: 'register-password', type: 'password' },
    { id: 'confirm-password', type: 'password' },
    { id: 'email', type: 'email' }
];

inputsToValidate.forEach(input => {
    const element = document.getElementById(input.id);
    if (element) {
        element.addEventListener('blur', function() {
            if (input.id === 'confirm-password') {
                validateConfirmPassword();
            } else {
                validateInput(input.id, input.type);
            }
        });
    }
});

// 角色选择验证
document.getElementById('user-role').addEventListener('change', function() {
    validateRole();
});

// 点击模态框外部关闭
document.getElementById('terms-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// ESC键关闭模态框
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否有记住的登录信息
    const remember = localStorage.getItem('forestry_remember') === 'true';
    if (remember) {
        document.getElementById('remember-me').checked = true;

        // 尝试自动填充用户名
        const savedUser = localStorage.getItem('forestry_user');
        if (savedUser) {
            try {
                const user = JSON.parse(savedUser);
                document.getElementById('login-username').value = user.username;
            } catch (e) {
                // 忽略错误
            }
        }
    }

    // 检查URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    if (action === 'register') {
        switchTab('register');
    }
});