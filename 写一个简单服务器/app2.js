const http = require('http')

const service = http.createServer()

// 监听客户端请求
service.on('request', function(req, res){
    console.log('页面rul：' + req.url + " 请求类型："  + req.method)

    //解决中文乱码
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end('请求成功') 
})

// 启动服务器

service.listen(80, function(){
    console.log('run service')
})