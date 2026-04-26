const express = require('express');

const router = express.Router()
const user_handler = require('../router_handler/user')
const { reg_login_schema } = require('../schema/user');
const validate = require('../middleware/joiValidate');

//注册新用户
router.post('/reguser', validate(reg_login_schema), user_handler.regUser);
//登录
router.post('/login', user_handler.login)

module.exports = router