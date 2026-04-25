// src/pages/Login/index.tsx
import React, { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
// 1. 直接从 'umi' 导入 history 对象
import { history, request } from 'umi';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);

   const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // 2. 发送 POST 请求到 /api/login
      // 注意：这里假设后端返回的数据结构是 { code: 200, msg: '...', data: ... }
      // 请根据你的实际后端接口调整字段名（如 code 可能是 status 或 success）
      const response = await request('/api/login', {
        method: 'POST',
        data: values,
      });
      console.log(response, 'responseresponseresponse')
      // 3. 判断登录是否成功
      // 这里的判断逻辑取决于你的后端定义，常见的是 response.code === 200 或 response.status === 0
      if (response.success) {
        message.success(response.msg || '登录成功！');
        
        // 4. 存储 Token (假设后端返回在 response.data.token 或 response.token)
        // 请根据实际返回结构调整
        // const token = response.data?.token || response.token;
        // if (token) {
        //     localStorage.setItem('token', token);
        // }

        // 5. 跳转到 home 页面
        history.push('/home');
      } else {
        // 接口请求成功但业务逻辑失败（如密码错误）
        message.error(response.msg || '登录失败，请检查用户名和密码');
      }

    } catch (error) {
      // 6. 处理网络错误或服务器异常
      console.error('登录错误:', error);
      // 如果 request 拦截器没有统一处理错误提示，可以在这里手动提示
      message.error('网络异常或服务器错误');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5' }}>
      <Card style={{ width: 400, boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 30 }}>用户登录</h2>
        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名!' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              size="large"
              block
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;