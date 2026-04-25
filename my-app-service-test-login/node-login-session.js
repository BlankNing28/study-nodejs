const express = require('express');
const session = require('express-session');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://localhost:8000', // 允许前端地址
    credentials: true                // 允许携带 Cookie
}));
// --- 基础配置 ---
app.use(express.json()); // 解析 JSON 请求体
app.use(session({
    secret: 'keyboard cat', // 密钥，任意字符串
    resave: false,
    saveUninitialized: false,
    cookie: {
        // 关键：设置过期时间（毫秒）
        maxAge: 10000,  // 7天内都不用重新登录
        sameSite: 'lax',       // 加这个！跨域必须
        httpOnly: true         // 加这个（安全，默认也会有）
    }
}));

// --- 1. 向 Session 存数据 (登录) ---
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    // 模拟简单的验证
    if (username === 'admin' && password === '123456') {
        // 验证通过，将用户信息存入 Session
        req.session.user = {
            username: username,
            password: password
        };
        req.session.isLogin = true; // 标记登录状态

        // 修改点：添加 success: true
        res.send({
            success: true,
            msg: '登录成功',
            data: req.session.user
        });
    } else {
        // 修改点：添加 success: false
        res.send({
            success: false,
            msg: '账号或密码错误'
        });
    }
});

// --- 2. 从 Session 取数据 (获取当前登录用户) ---
app.get('/api/userinfo', (req, res) => {
    // 判断是否已登录
    console.log(req.session)
    if (req.session.isLogin) {
        // 修改点：添加 success: true
        res.send({
            success: true,
            msg: '获取成功',
            data: req.session.user,
        });
    } else {
        // 修改点：添加 success: false
        res.send({
            success: false,
            msg: '用户未登录'
        });
    }
});

// --- 3. 退出登录 (清空 Session) ---
app.post('/api/logout', (req, res) => {
    // 销毁 session
    req.session.destroy((err) => {
        if (err) {
            // 修改点：添加 success: false
            return res.send({
                success: false,
                msg: '退出失败'
            });
        }
        // 修改点：添加 success: true
        res.send({
            success: true,
            msg: '退出登录成功'
        });
    });
});

// 启动服务器
app.listen(3000, () => {
    console.log('服务器已启动，端口 80');
});