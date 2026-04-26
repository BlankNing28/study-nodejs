// 1. 引入数据库驱动（mysql2 性能更好，官方推荐）
const mysql = require('mysql');

const db = mysql.createPool({
    host: '127.0.0.1',     
    user: 'root',         
    password: 'ning963.', 
    database: `my_db_01`,  
    port: 3306    
});

module.exports = db