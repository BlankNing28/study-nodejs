// src/pages/Login/index.tsx
import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Drawer } from 'antd'; // 1. 引入 Drawer
import { UserOutlined, LockOutlined, RightOutlined } from '@ant-design/icons';
import { history, request } from 'umi';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false); // 2. 控制抽屉显示的状态
  const [regLoading, setRegLoading] = useState(false); // 注册按钮的加载状态

  // 登录逻辑
  const onFinish = async (values: any) => {
    setLoading(true);
    
    try {
      const response = await request('/api/login', {
        method: 'POST',
        data: values,
      });
      
      if (response.success) {
        message.success(response.message || '登录成功！');
        if(response.token){
          localStorage.setItem('accessToken', response.token)
        }
        history.push('/home');
      } else {
        message.error(response.message || '登录失败，请检查用户名和密码');
      }

    } catch (error) {
      console.error('登录错误:', error);
      message.error('网络异常或服务器错误');
    } finally {
      setLoading(false);
    }
  };

  // 3. 注册逻辑
  const onRegisterFinish = async (values: any) => {
    setRegLoading(true);
    console.log(values)
    try {
      const response = await request('/api/regUser', {
        method: 'POST',
        data: {
          username: values.username,
          password: values.password
        },
      });

      if (response.success) {
        message.success(response.message || '注册成功！请登录');
        setOpen(false); // 注册成功后关闭抽屉
        // 可选：注册成功后自动填充登录表单或直接跳转，这里选择关闭抽屉让用户手动登录
      } else {
        message.error(response.message || '注册失败');
      }
    } catch (error) {
      console.error('注册错误:', error);
      message.error('网络异常或服务器错误');
    } finally {
      setRegLoading(false);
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
          
          {/* 4. 添加注册链接 */}
          <div style={{ textAlign: 'center' }}>
            <a onClick={() => setOpen(true)} style={{ color: '#1890ff' }}>
              还没有账号？点击注册
            </a>
          </div>
        </Form>
      </Card>

      {/* 5. 注册抽屉组件 */}
      <Drawer
        title="用户注册"
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={400}
      >
        <Form
          name="register"
          layout="vertical"
          onFinish={onRegisterFinish}
        >
          <Form.Item
            name="username"
            label="用户名"
          >
            <Input prefix={<UserOutlined />} placeholder="请设置用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
          >
            <Input.Password prefix={<LockOutlined />} placeholder="请设置密码" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="确认密码"
            dependencies={['password']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致!'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="再次输入密码" />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={regLoading}
              block
            >
              立即注册
            </Button>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default Login;