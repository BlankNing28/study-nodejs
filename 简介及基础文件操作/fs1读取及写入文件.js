// 读取文件
const fs = require('fs')

fs.readFile('../简介.text', 'utf8', function(err, dataStr){
    console.log(err)
    console.log(dataStr)
})

// 写入文件
fs.writeFile('./write写入的文件2', '写入一段文字11', 'utf8', function(err, dataStr){
    console.log(err)
    console.log(dataStr)
})