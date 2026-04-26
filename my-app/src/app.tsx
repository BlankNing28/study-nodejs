// src/app.ts
import { history, request } from 'umi';
import type { RequestConfig } from 'umi';
import RightContent from '@/components/RightContent';

// 1. 定义获取用户信息的函数（通常在 services/user.ts 中）
const fetchUserInfo = async () => {
  const token = localStorage.getItem('accessToken');
  console.log(token)
  try {
    const data = await request('/admin/userinfo', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    console.error('获取用户信息失败', error);
    throw error; 
  }
};
// 2. 运行时 Layout 配置 (注意：这里使用 rightRender)
export const layout = () => {
  return {
    // 渲染右上角内容
    rightContentRender: () => <RightContent />,

    // 其他布局配置...
    title: '我的系统',
  };
};
// 2. 核心逻辑：getInitialState
export async function getInitialState() {
  const { location } = history;
  // 如果是登录页或注册页，不需要校验用户信息，直接放行
  if (location.pathname === '/login' || location.pathname === '/register') {
    return {};
  }

  try {
    // 尝试获取用户信息
    const currentUser = await fetchUserInfo();
    if (currentUser?.success) {
      return { currentUser };

    } else {
      history.replace('/login?redirect=' + location.pathname);

    }
    // 成功获取，返回数据供全局使用
  } catch (error) {
    // 获取失败（比如 token 过期），强制跳转到登录页
    // 记得带上 redirect 参数，登录成功后可以跳回来
    history.replace('/login?redirect=' + location.pathname);
    return {};
  }
}
