# Enterprise Manage System

现代化企业级后台管理系统（Vue 3 + NestJS + MySQL）。

## 技术栈

当前项目技术栈如下：

**前端**
- Vue 3（`<script setup>` + TypeScript）
- Element Plus（UI）
- Pinia（状态）
- Vue Router（含动态路由 / 守卫）
- Vite（构建）
- Axios（请求封装）

**后端**
- Node.js + NestJS 10
- JWT + Passport（登录鉴权）
- class-validator（参数校验）
- bcryptjs（密码加密）

**数据层**
- MySQL 兼容库（本机当前跑的是 MariaDB 12.3）
- TypeORM（ORM）

**权限与工程**
- RBAC（用户 / 角色 / 菜单 + 按钮级 `sys:user:add` 等）
- 统一响应 `{ code, data, message }`
- 前端 `v-permission` + `usePermission`

**默认账号**：`admin` / `admin123`

| 层 | 技术 |
|---|---|
| 前端 | Vue 3 (`<script setup>` + TS) · Element Plus · Pinia · Vue Router · Vite · Axios |
| 后端 | **Node.js · NestJS 10** · JWT · Passport · class-validator · bcryptjs |
| 数据库 | **MySQL / MariaDB** · **TypeORM** |
| 规范 | 统一 `code/data/message` 响应 · RBAC（菜单 + 按钮级权限） |

## 目录结构

```
EnterpriseManageSystem/
├── docs/                 # 架构与规范文档
├── sql/                  # 数据库建表与初始化脚本
├── backend/              # NestJS 后端
└── frontend/             # Vue 3 前端
```

## 快速启动

### 1. 数据库

```bash
mysql -u root -p < sql/rbac_schema.sql
```

### 2. 后端

```bash
cd backend
cp .env.example .env   # 按需修改数据库连接
npm install
npm run start:dev
# http://localhost:3000
```

### 3. 前端

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```

### 默认账号

- 用户名：`admin`
- 密码：`admin123`

## 免费线上演示

仓库根目录的 `render.yaml` 可在 Render 创建免费 API 与静态前端；数据库使用 TiDB Cloud Starter 的 MySQL 兼容免费额度。Render 免费 API 空闲后会休眠，首次打开或登录时可能需要等待唤醒。TiDB 达到免费额度后会暂停新连接，不会自动扩容计费。

首次部署需要先在 TiDB Cloud Starter 创建 MySQL 兼容实例，再通过 Render Blueprint 部署本仓库。将 TiDB 的连接主机、用户名、密码填入 Render 提示；数据库名使用 `enterprise_manage`。然后在 Blueprint 提示中将 `CORS_ORIGIN` 设为前端 Render 域名，将 `VITE_API_BASE_URL` 设为后端 Render 域名并追加 `/api`。若 Render 给服务分配了不同域名，请按控制台显示值填写。

部署后，在 TiDB SQL 编辑器中依次执行 `sql/rbac_schema.sql`、`sql/member_schema.sql`、`sql/booking_schema.sql` 和 `sql/report_schema.sql`。演示登录账号为 `admin`，首次部署密码为 `admin123`；请登录后立即修改密码，不要在此演示环境存放真实业务数据。

## 模块说明

1. **系统架构与规范** — 见 `docs/architecture.md`
2. **RBAC 权限与建表** — 见 `sql/rbac_schema.sql`
3. **前端核心底座** — Axios / 动态路由 / `v-permission`
4. **用户管理闭环** — 分页查询、增删改、状态切换

## Railway 部署

项目可在 Railway 中创建三个服务：

1. MySQL 数据库服务。
2. 后端服务，根目录设置为 `backend`。
3. 前端服务，根目录设置为 `frontend`。

后端需要配置 `DB_HOST`、`DB_PORT`、`DB_USERNAME`、`DB_PASSWORD`、`DB_DATABASE`、`JWT_SECRET`、`JWT_EXPIRES_IN` 和 `CORS_ORIGIN`。前端需要配置 `VITE_API_BASE_URL`，值为后端公开域名加 `/api`。
