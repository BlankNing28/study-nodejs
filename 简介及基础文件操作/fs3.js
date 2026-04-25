const path = require('path')

// 拼接
const pathStr = path.join('/a', '/b', '../../', 'c')

console.log(pathStr, 'path')

// 路径最后一部分

const fullName = path.basename('./a/b/c/index.html')

console.log(fullName, 'fullName')

const fullName2 = path.basename('./a/b/c/index.html', '.html')

console.log(fullName2, 'fullName2')


// 路径后缀

const fpath = path.extname('./a/c/d/index.html')

console.log(fpath, 'fpath')