# 部署指南

## 🚀 推荐部署方案

### 方案 1: Vercel（推荐，免费快速）

#### 步骤：

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   cd c:/buddy/TeacherShare/travel-blog-cute
   vercel
   ```

4. **按照提示操作：**
   - Set up and deploy? → Yes
   - Which scope? → 选择您的账号
   - Link to existing project? → No
   - What's your project's name? → 输入项目名称（如：travel-blog-cute）
   - In which directory is your code located? → ./
   - Override settings? → No

5. **完成！** Vercel 会提供一个访问链接，如：`https://travel-blog-cute.vercel.app`

---

### 方案 2: CloudBase（国内访问快）

#### 步骤：

1. **点击 IDE 集成菜单中的 CloudBase**
2. **完成登录授权**
3. **按照提示完成部署**

---

### 方案 3: GitHub + Vercel（自动部署）

#### 步骤：

1. **推送到 GitHub**
   ```bash
   cd c:/buddy/TeacherShare/travel-blog-cute
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```

2. **在 Vercel 导入项目**
   - 访问 https://vercel.com/new
   - 导入刚才的 GitHub 仓库
   - 自动部署完成

---

### 方案 4: Netlify（备选）

#### 步骤：

1. **构建项目**
   ```bash
   npm run build
   ```

2. **访问 https://www.netlify.com**

3. **拖拽 `dist` 文件夹到 Netlify**

4. **完成！**

---

## 📝 部署前检查清单

- [ ] 运行 `npm run build` 确保无错误
- [ ] 检查图片路径是否正确
- [ ] 更新个人信息（姓名、简介等）
- [ ] 测试所有链接是否正常

---

## 🎯 推荐选择

| 方案 | 优势 | 适用场景 |
|------|------|----------|
| Vercel | 免费快速、自动HTTPS | 国际访问、个人博客 |
| CloudBase | 国内访问快 | 国内用户为主 |
| GitHub+Vercel | 持续集成 | 代码托管+部署一体化 |
| Netlify | 简单易用 | 快速部署 |

---

## ⚠️ 注意事项

1. **首次部署可能需要 1-2 分钟**
2. **确保 node_modules 不提交到 Git**
3. **更新内容后重新部署即可**

---

需要我帮您执行哪种部署方案？请告诉我您的选择！
