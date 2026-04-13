## Plan: 创建 Vue Router 登录首页路由

TL;DR - 在项目中引入 Vue Router，创建默认登录页和登录成功后跳转的首页，并更新入口文件与 App 组件以支持路由视图。

**Steps**

1. 安装依赖
   - 在 `package.json` 中添加 `vue-router`，并执行安装。
2. 创建路由模块
   - 新建 `src/router/index.ts`。
   - 使用 `createRouter` 和 `createWebHistory` 定义两条路由：`/login` 和 `/home`。
   - 设定根路径 `/` 重定向到 `/login`。
   - 添加简单路由守卫：`/home` 需要认证，判断 `localStorage` 中是否存在登录 token。
3. 创建页面视图
   - 新建 `src/views/LoginView.vue`：包含登录表单、用户名/密码字段和登录按钮。
   - 登录提交后模拟成功，写入简单 token，并跳转到 `/home`。
   - 新建 `src/views/HomeView.vue`：欢迎文本、登出按钮，登出时清除 token 并跳回 `/login`。
4. 更新应用入口
   - 修改 `src/main.ts`，导入并挂载 `router`，以及现有 `pinia`。
5. 更新 App 组件
   - 修改 `src/App.vue`，将现有 UI 包装于 `el-config-provider` 内，并替换页面内容为 `router-view`。

**Relevant files**

- `package.json` — 添加 `vue-router` 依赖。
- `src/main.ts` — 引入并挂载 `router`。
- `src/App.vue` — 渲染 `router-view`。
- `src/router/index.ts` — 路由配置与守卫。
- `src/views/LoginView.vue` — 登录页面。
- `src/views/HomeView.vue` — 登录成功后的首页。

**Verification**

1. 运行 `npm install` 后启动项目。
2. 访问应用默认地址，确认页面显示登录页。
3. 提交登录表单，确认跳转到首页。
4. 在首页点击登出，确认返回登录页。
5. 直接访问 `/home` 时，若未登录应重定向回 `/login`。

**Decisions**

- 采用 `vue-router` 作为路由解决方案。
- 使用简单本地登录状态（`localStorage` token）来保持流程可测试。
- 不做后端真实认证集成，除非你后续要求。

**Further Considerations**

1. 如果你希望后续实现真实 API 登录，我可以继续把登录表单改成调用现有 `axios` 封装。
2. 如果你希望首页展示更复杂的数据或侧边栏，我可以继续扩展 `HomeView`。
