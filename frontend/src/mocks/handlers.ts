import { http, HttpResponse } from 'msw';

// 用户数据
const mockUsers = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  username: `user_${i + 1}`,
  nickname: `用户${i + 1}`,
  email: `user${i + 1}@ruyi.com`,
  role: i % 3 === 0 ? '管理员' : i % 3 === 1 ? '编辑' : '访客',
  status: i % 5 === 0 ? '禁用' : '启用',
  createdAt: `2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
}));

export const handlers = [
  // 仪表盘统计
  http.get('/api/dashboard/stats', () => {
    return HttpResponse.json({
      code: 0,
      data: {
        totalUsers: 12847,
        totalOrders: 5621,
        totalRevenue: 892400,
        activeSessions: 347,
      },
      message: 'ok',
    });
  }),

  // 用户列表
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 10;
    const keyword = url.searchParams.get('keyword') || '';

    let filtered = [...mockUsers];
    if (keyword) {
      filtered = mockUsers.filter(
        (u) => u.nickname.includes(keyword) || u.username.includes(keyword) || u.email.includes(keyword),
      );
    }

    const start = (page - 1) * pageSize;
    const list = filtered.slice(start, start + pageSize);

    return HttpResponse.json({
      code: 0,
      data: { list, total: filtered.length, page, pageSize },
      message: 'ok',
    });
  }),

  // 用户详情
  http.get('/api/users/:id', ({ params }) => {
    const user = mockUsers.find((u) => u.id === Number(params.id));
    return HttpResponse.json({
      code: 0,
      data: user ?? null,
      message: user ? 'ok' : '用户不存在',
    });
  }),

  // 创建用户
  http.post('/api/users', async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({
      code: 0,
      data: { id: Date.now(), ...body, createdAt: new Date().toISOString() },
      message: '创建成功',
    });
  }),

  // 更新用户
  http.put('/api/users/:id', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      code: 0,
      data: body,
      message: '更新成功',
    });
  }),

  // 删除用户
  http.delete('/api/users/:id', () => {
    return HttpResponse.json({ code: 0, data: null, message: '删除成功' });
  }),

  // 登录
  http.post('/api/auth/login', () => {
    return HttpResponse.json({
      code: 0,
      data: {
        token: 'mock-token-xxx',
        userInfo: {
          id: 1,
          username: 'admin',
          nickname: '吴奂希',
          permissions: ['*'],
        },
      },
      message: '登录成功',
    });
  }),
];
