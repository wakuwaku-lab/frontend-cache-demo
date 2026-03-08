/**
 * Frontend Cache Demo Application
 * Demonstrates 6 levels of caching in web applications
 */

const i18n = {
  ja: null,
  en: null,
  zh: null
};

let currentLang = 'ja';
let renderCount = 0;
const runtimeCache = new Map();
let swRegistered = false;

async function loadTranslations() {
  const langs = ['ja', 'en', 'zh'];
  for (const lang of langs) {
    try {
      const response = await fetch(`i18n/${lang}.json`);
      i18n[lang] = await response.json();
    } catch (e) {
      console.error(`Failed to load ${lang} translations:`, e);
    }
  }
}

function t(key) {
  const keys = key.split('.');
  let value = i18n[currentLang];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}

function updateUI() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  document.documentElement.lang = currentLang;
}

function switchLanguage(lang) {
  currentLang = lang;
  updateUI();
}

function showResult(elementId, message, type = 'info') {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = `result show ${type}`;
}

function hideResult(elementId) {
  const el = document.getElementById(elementId);
  el.className = 'result';
}

const ExpensiveComponent = {
  render: function (data) {
    renderCount++;
    document.getElementById('component-info').textContent = `Render count: ${renderCount}`;
    return { rendered: true, data };
  }
};

function testComponentCache() {
  const mockData = { id: 1, name: 'Test Data' };
  const result = ExpensiveComponent.render(mockData);

  const message = renderCount > 1
    ? t('results.componentSkipped')
    : t('results.componentRendered');

  showResult('component-result', `${message} (${renderCount})`, 'info');
}

const mockApiData = {
  1: { id: 1, name: 'User 1', email: 'user1@example.com' },
  2: { id: 2, name: 'User 2', email: 'user2@example.com' },
  3: { id: 3, name: 'User 3', email: 'user3@example.com' }
};

async function fetchFromApi(id) {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockApiData[id];
}

async function testRuntimeCache() {
  const userId = Math.floor(Math.random() * 3) + 1;

  if (runtimeCache.has(userId)) {
    const cachedData = runtimeCache.get(userId);
    showResult('runtime-result', `${t('results.fetchedFromCache')} - ID: ${userId}`, 'success');
    document.getElementById('runtime-info').textContent = `Cache size: ${runtimeCache.size}`;
    return;
  }

  const data = await fetchFromApi(userId);
  runtimeCache.set(userId, data);

  showResult('runtime-result', `${t('results.fetchedFromApi')} - ${data.name}`, 'info');
  document.getElementById('runtime-info').textContent = `Cache size: ${runtimeCache.size}`;
}

const STORAGE_KEY = 'frontend_cache_demo_data';

function testPersistentCache() {
  const testData = {
    timestamp: Date.now(),
    data: { message: 'Hello from persistent cache!', count: Math.floor(Math.random() * 100) }
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testData));
    showResult('persistent-result', t('results.savedToStorage'), 'success');
    document.getElementById('persistent-info').textContent = `Storage: ${JSON.stringify(testData.data).substring(0, 30)}...`;
  } catch (e) {
    showResult('persistent-result', `Error: ${e.message}`, 'warning');
  }
}

function loadPersistentCache() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      document.getElementById('persistent-info').textContent = `Storage: ${JSON.stringify(data.data).substring(0, 30)}...`;
      return data;
    }
  } catch (e) {
    console.error('Error loading from storage:', e);
  }
  return null;
}

function clearPersistentCache() {
  localStorage.removeItem(STORAGE_KEY);
  document.getElementById('persistent-info').textContent = 'Storage: empty';
  showResult('persistent-result', t('results.cacheCleared'), 'warning');
}

async function testServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    showResult('sw-result', t('results.swNotSupported'), 'warning');
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register('sw.js');
    swRegistered = true;
    document.getElementById('sw-info').textContent = 'SW: registered';
    showResult('sw-result', t('results.swRegistered'), 'success');
  } catch (e) {
    document.getElementById('sw-info').textContent = 'SW: error';
    showResult('sw-result', `Error: ${e.message}`, 'warning');
  }
}

const httpCacheStore = new Map();

function testHttpCache() {
  const url = '/api/demo-data';
  const now = Date.now();
  const cacheExpiry = 30000;

  if (httpCacheStore.has(url)) {
    const cached = httpCacheStore.get(url);
    if (now - cached.timestamp < cacheExpiry) {
      showResult('http-result', `${t('results.fetchedFromCache')} (${cached.source})`, 'success');
      document.getElementById('http-info').textContent = `Status: cached, age: ${now - cached.timestamp}ms`;
      return;
    }
  }

  httpCacheStore.set(url, {
    data: { demo: 'data' },
    timestamp: now,
    source: 'network'
  });

  showResult('http-result', t('results.fetchedFromApi'), 'info');
  document.getElementById('http-info').textContent = 'Status: fetched from network';
}

function testCdnCache() {
  const cdnRegions = ['Tokyo', 'Singapore', 'Frankfurt', 'New York', 'San Francisco'];
  const randomRegion = cdnRegions[Math.floor(Math.random() * cdnRegions.length)];

  showResult('cdn-result', `Served from: ${randomRegion} edge server`, 'success');
  document.getElementById('cdn-info').textContent = `CDN: ${randomRegion}`;
}

async function init() {
  await loadTranslations();
  updateUI();

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
  });

  document.getElementById('test-component').addEventListener('click', testComponentCache);
  document.getElementById('test-runtime').addEventListener('click', testRuntimeCache);
  document.getElementById('test-persistent').addEventListener('click', testPersistentCache);
  document.getElementById('clear-persistent').addEventListener('click', clearPersistentCache);
  document.getElementById('test-sw').addEventListener('click', testServiceWorker);
  document.getElementById('test-http').addEventListener('click', testHttpCache);
  document.getElementById('test-cdn').addEventListener('click', testCdnCache);

  loadPersistentCache();
}

document.addEventListener('DOMContentLoaded', init);
