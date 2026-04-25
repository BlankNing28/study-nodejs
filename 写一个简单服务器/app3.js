const express = require('express')

const app = express()

// 要放在cors普通接口之前 jsonP
app.get('/api/jsonp', (req, res) => {
    // 得到函数名称
    console.log(req.query)
    const funName = req.query.callback
 
    const data = { name: '阿三', age: 12}
 
    const scriptStr = `${funName}${JSON.stringify(data)}`
 
    res.send(scriptStr)
 })

// 解析表单数据的中间件（post请求）   路由之前
app.use(express.urlencoded({ extended: false }))

const cors = require('cors');
app.use(cors())

// 导入路由模块
const router = require('./apiRouter')


//把路由模块注册到app
app.use('/api', router)


app.listen(80, () => {
    console.log('http://127.0.0.1')
})