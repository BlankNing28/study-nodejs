const Joi = require('joi');

const username = Joi.string().alphanum().min(3).max(12).required();
// 修复：密码正则
const password = Joi.string().pattern(/^\S{6,12}$/).required();

module.exports.reg_login_schema = Joi.object({
    username,
    password
});