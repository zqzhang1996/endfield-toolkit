# Endfield Toolkit

一个集成多个游戏工具的 Web 应用。

## 技术栈

- React 18
- TypeScript
- Vite
- React Router v6

## 开发指令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 代码检查
npm run lint
```

## 项目结构

```
src/
├── features/              # 功能模块
│   ├── home/             # 首页
│   ├── progression-calculator/  # 养成材料计算器
│   └── timeline-editor/  # 时间轴编辑器
├── layouts/              # 布局组件
├── components/           # 共享组件
└── App.tsx              # 路由配置
```

## 部署说明

项目使用前端路由，部署到 Nginx 时需要配置：

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## 工具列表

- 🏠 首页
- 📊 养成材料计算器
- ⏱️ 时间轴编辑器

---

开发中...