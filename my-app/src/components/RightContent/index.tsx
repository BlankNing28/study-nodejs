import React from 'react';
import { Button, Space, message, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { request, history } from 'umi';

const RightContent = () => {
  // 在实际项目中，这里可以从 initialState 或全局状态管理工具中获取用户信息
  // 比如：const { initialState } = useModel('@@initialState');
  const currentUser = { name: 'Admin User' };

  const handleLogout = async () => {
    try {
      // 1. 调用后端退出接口
      // await request('/api/logout', { method: 'POST' });

      // message.success('已退出登录');

      // // 2. 清除本地可能残留的状态
      // localStorage.removeItem('token');

      // // 3. 跳转到登录页
      // history.push('/login');


      //如果是jwt的话
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      // 跳转登录
      location.replace('/login')

    } catch (error) {
      message.error('退出失败');
      console.error(error);
    }
  };

  return (
    <Space size="middle">
      {/* 显示用户信息 */}
      <span style={{ padding: '0 8px' }}>
        <Avatar style={{ backgroundColor: '#1890ff', marginRight: 8 }} icon={<UserOutlined />} />
        {currentUser?.name || '未登录'}
      </span>

      {/* 退出按钮 */}
      <Button
        type="text"
        icon={<LogoutOutlined />}
        onClick={handleLogout}
      >
        退出登录
      </Button>
    </Space>
  );
};

export default RightContent;