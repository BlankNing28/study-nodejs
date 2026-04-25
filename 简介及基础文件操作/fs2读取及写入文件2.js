const fs = require('fs')

fs.readFile('./study1', 'utf8', function (err, dataStr) {
    if (err) {
        return console.log('读取失败' + err)
    }

    console.log('读取成功' + dataStr)

    const strList = dataStr.split(' ')

    const result = strList
        .map(item => item.replace('=', '：'))  // 把 = 换成 中文冒号：
        .join('\n'); // 用换行符连接


    if(result){
        fs.writeFile(__dirname +'/study2', result, 'utf-8', function(errWrite, dataWrite){
            if(errWrite){
                return console.log('写入失败' + errWrite)
            }
            console.log('写入成功' + dataWrite)
        })
    }
})