const express = require('express');
//导入用于生成 JWT 字符串的包
const jwt = require('jsonwebtoken');
//导入用于将客户端发送过来的 JWT 字符串，解析还原成 JSON 对象的包
const { expressjwt: expressJwt } = require('express-jwt');
const app = express();
app.use(express.json()); // 解析 JSON 请求体

// 秘钥（自己改成复杂的，别泄露）
const SECRET_KEY = 'my-secret-2026';

//使用 app.use()来注册中间件
// expressJWT({secret:secretKey })就是用来解析 Token 的中间件
//.unless({path:[/^\/api\//]})用来指定哪些接口不需要访问权限
app.use(
  expressJwt({ 
    secret: SECRET_KEY, 
    algorithms: ['HS256'] // 必须添加这一行，指定算法
  }).unless({
    // 3. 修正正则：匹配以 /api/ 开头的路径，不需要外层的单引号
    path: [/^\/admin\//] 
  })
);

// 1. 登录接口：生成JWT
app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;

    // 模拟简单的验证
    if (username === 'admin' && password === '123456') {
        const token = jwt.sign(
            {username},
            SECRET_KEY,
            { expiresIn: '1h' } // token有效期
        );
        res.json({
            code: 200,
            success: true,
            msg: '登录成功',
            token
        });
    } else {
        // 修改点：添加 success: false
        res.send({
            success: false,
            msg: '账号或密码错误'
        });
    }
});

app.get('/admin/userinfo', (req, res) => {
    // 判断是否已登录
    // 如果是旧版，可能在 req.user 中
    //  const user = req.auth; 
     const user= req.auth; 
    res.json({
        code: 200,
        msg: '获取成功',
        data:user,
        success: true,
    });
});

// 4. 错误处理 (必不可少)
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        console.log(111)
        res.status(401).json({ msg: 'Token 无效或过期' });
    } else {
        res.status(500).json({ msg: '服务器错误' });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});