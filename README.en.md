# Frontend Cache Demo

An interactive demo application to learn about 6 levels of caching in web applications.

## Cache Levels

1. **Component Cache** - UI re-render optimization using React.memo, useMemo, useCallback
2. **Runtime Memory Cache** - Temporarily store API responses and computed results in RAM
3. **Persistent Cache** - Data persistence using localStorage/IndexedDB
4. **Service Worker Cache** - Network request control via proxy layer
5. **HTTP Cache** - Browser built-in caching via Cache-Control, ETag
6. **CDN Edge Cache** - Cache distributed across worldwide CDN servers

## How to Run

### Using Simple Server

```bash
cd frontend-cache-demo
python3 -m http.server 8080
```

Open http://localhost:8080 in your browser.

### Using Docker

```bash
cd frontend-cache-demo
docker-compose up
```

Open http://localhost:8080 in your browser.

## Features

- Interactive testing of each cache level
- Support for 3 languages (Japanese, English, Chinese)
- Default language: Japanese
- Visual cache operation display

## Tech Stack

- Vanilla JavaScript
- HTML5/CSS3
- Service Worker API
- localStorage API

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Project:** [frontend-cache-demo slide](https://wakuwaku-lab.github.io/frontend-cache-demo)
**App:** [frontend-cache-demo app.html](https://wakuwaku-lab.github.io/frontend-cache-demo/app.html)
