const express = require('express')
const cors = require('cors') // 引入 cors

// 创建web服务器
const app = express()
app.use(cors()) 
app.use(express.json()) 

app.get('/user', (req, res) => {
    res.send({age: 18, name: '张三'})
})
app.post('/user', (req, res) => {
    res.send({age: 20, name: '李四'})
})

app.get('/shop/:id', (req, res) => {
    console.log(req.query, '===>') // 获取：后面的值
    console.log(req.params, '===>') // 获取id
    res.send('获取了参数')
})

// 启动web服务器
app.listen(80, () => {
    console.log( '启动了')
})