const db = require('../db')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config') 

exports.regUser = (req, res) => {
    const userinfo = req.body
    // 1. 定义 SQL 语句：查询指定用户名是否存在
    const sqlStr = 'SELECT * FROM ev_users WHERE username = ?';

    db.query(sqlStr, userinfo.username, (err, results) => {
        if (err) {
            return res.cc(err)
        }
        if (results.length > 0) {
            return res.cc('用户名被占用，请更换其他用户名!')
        }

        // 加密密码
        const hashedPassword = bcrypt.hashSync(userinfo.password, 10)
        const sql = 'INSERT INTO ev_users SET ?'
        const userData = {
            username: userinfo.username,
            password: hashedPassword
        }

        db.query(sql, userData, (err, results) => {
            if (err) {
                return res.cc(err)
            }

            if (results.affectedRows !== 1) {
                return res.cc('注册用户失败，请稍后再试!')
            }

            res.cc('注册成功!', 0)
        })

    });
}

exports.login = (req, res) => {
    const userinfo = req.body
    // 根据用户名查询用户
    const sqlStr = 'SELECT * FROM ev_users WHERE username = ?'

    db.query(sqlStr, userinfo.username, (err, results) => {
        if (err) {
            return res.cc(err)
        }

        // 3. 判断用户是否存在 (数组长度为 0 表示没查到)
        if (results.length !== 1) {
            return res.cc('用户不存在')
        }

        const user = results[0]
        // bcrypt.compareSync(用户输入的明文密码, 数据库中的密文密码)
        const compareResult = bcrypt.compareSync(userinfo.password, user.password)
        console.log(compareResult)
        // 5. 判断密码是否匹配
        if (!compareResult) {
            return res.cc('密码错误')
        }
        const token = jwt.sign(
            { username: userinfo.username },
            config.SECRET_KEY,
            { expiresIn: config.expiresIn } // token有效期
        );
        res.cc({
            code: 200,
            success: true,
            msg: '登录成功',
            token
        }, 0)
    })
}