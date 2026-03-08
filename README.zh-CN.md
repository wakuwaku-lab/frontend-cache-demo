# 前端缓存演示

一个交互式演示应用程序，用于学习Web应用程序中的6个缓存级别。

## 缓存级别

1. **组件缓存** - 使用React.memo、useMemo、useCallback优化UI重新渲染
2. **运行时内存缓存** - 在RAM中临时存储API响应和计算结果
3. **持久缓存** - 使用localStorage/IndexedDB进行数据持久化
4. **Service Worker缓存** - 通过代理层控制网络请求
5. **HTTP缓存** - 通过Cache-Control、ETag实现浏览器内置缓存
6. **CDN边缘缓存** - 分布在全球CDN服务器上的缓存

## 运行方法

### 使用简单服务器

```bash
cd frontend-cache-demo
python3 -m http.server 8080
```

在浏览器中打开 http://localhost:8080。

### 使用Docker

```bash
cd frontend-cache-demo
docker-compose up
```

在浏览器中打开 http://localhost:8080。

## 功能

- 交互式测试每个缓存级别
- 支持3种语言（日语、英语、中文）
- 默认语言：日语
- 缓存操作可视化显示

## 技术栈

- Vanilla JavaScript
- HTML5/CSS3
- Service Worker API
- localStorage API

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Project:** [frontend-cache-demo slide](https://wakuwaku-lab.github.io/frontend-cache-demo)
**App:** [frontend-cache-demo app.html](https://wakuwaku-lab.github.io/frontend-cache-demo/app.html)
