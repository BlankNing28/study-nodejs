const express = require('express');
const cors = require('cors');
//导入用于生成 JWT 字符串的包
const jwt = require('jsonwebtoken');
//导入用于将客户端发送过来的 JWT 字符串，解析还原成 JSON 对象的包
const { expressjwt: expressJwt } = require('express-jwt');
const app = express()
const config = require('./config') 

app.use(cors());
// cors进阶配置
// const corsOptions = { };

// 必须写在路由之前， 用于解析application/x-www-form-urlencoded 表单格式
app.use(express.urlencoded({ extended: false }));
// 用于解析前端发送的 JSON 数据
app.use(express.json());
app.use(
  expressJwt({
    secret: config.SECRET_KEY,
    algorithms: ['HS256'] // 必须添加这一行，指定算法
  }).unless({
    // 3. 修正正则：匹配以 /api/ 开头的路径，不需要外层的单引号
    path: [/^\/api\//]
  })
);
app.use((req, res, next) => {
  /**
   * @param {Error|string} err - 错误对象 或 提示消息字符串
   * @param {number} status - 状态码，默认为 1 (表示失败)
   */
  res.cc = function (err, status = 1) {
    res.send({
      status, // 状态：0 表示成功，1 表示失败
      // 判断 err 是 Error 对象还是字符串
      message: err instanceof Error ? err.message : err,
      success: status === 0
    });
  };
  next();
});

const userRputer = require('./router/user')
app.use('/api', userRputer)

const Joi = require('joi');
app.use((err, req, res, next) => {
  // 如果是 joi 的校验错误，自动返回给前端
  if (err instanceof Joi.ValidationError) {
    return res.cc(err);
  }
  if (err.name === 'UnauthorizedError') {
    console.log(111)
    res.status(401).json({ msg: 'Token 无效或过期' });
  } else {
    res.status(500).json({ msg: '服务器错误' });
  }
  res.cc(err);
});

app.listen(3007, () => {
  console.log('Server running on http://127.0.0.1:3007');
});