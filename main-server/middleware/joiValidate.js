// 封装一个通用的 Joi 校验中间件
module.exports = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
        console.log(error)
      // 注意：必须用 details[0].message 才会显示正确中文提示
      return res.cc(error.details[0].message);
    }
    next();
  };
};