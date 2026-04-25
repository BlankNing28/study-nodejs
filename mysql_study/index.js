// 1. 引入数据库驱动（mysql2 性能更好，官方推荐）
const mysql = require('mysql');

// 2. 配置本地数据库连接信息
// 请改成你自己的本地数据库账号密码
const db = mysql.createPool({
    host: '127.0.0.1',      // 本地地址
    user: 'root',           // 你的数据库用户名（默认root）
    password: 'ning963.',    // 你的数据库密码
    database: `study_test`,     // 你要连接的数据库名
    port: 3306              // MySQL默认端口
});

// ==========================
// 1. 查询所有用户
// ==========================
function findAll() {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) return console.log('查询失败', err);
    console.log('=== 所有用户 ===');
    console.log(result);
  });
}

// ==========================
// 2. 新增用户
// ==========================
function add() {
  const data = { username: '张三', password: '123456' };
  db.query('INSERT INTO users SET ?', data, (err, result) => {
    if (err) return console.log('新增失败', err);
    console.log('=== 新增成功 ===');
    console.log('新增ID：', result.insertId);
  });
}

// ==========================
// 3. 修改用户
// ==========================
function update(id) {
  db.query(
    'UPDATE users SET username=?, password=? WHERE id=?',
    ['李四', '654321', id],
    (err, result) => {
      if (err) return console.log('修改失败', err);
      console.log('=== 修改成功 ===');
    }
  );
}

// ==========================
// 4. 删除用户
// ==========================
function del(id) {
  db.query(
    'DELETE FROM users WHERE id=?',
    [id],
    (err, result) => {
      if (err) return console.log('删除失败', err);
      console.log('=== 删除成功 ===');
    }
  );
}

// ==========================
// 测试运行
// ==========================
// add();        // 新增
// update(1);   // 修改 id=1
// del(1);      // 删除 id=1
findAll();    // 查询