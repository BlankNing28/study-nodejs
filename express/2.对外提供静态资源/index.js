const express = require('express')

const app = express()

// 谁在前面  index.html是谁
app.use(express.static('./clock'))
app.use(express.static('./files'))
// app.use('/files', express.static('./files'))

app.listen(80, () => {
    console.log('启动服务器 http://127.0.0.1')
})