// ==UserScript==
// @name         彻底禁用长按弹出菜单（极简无UI版）
// @namespace    urn:local:disable-longpress-contextmenu
// @version      2.1.3
// @description  无任何悬浮按钮，拦截视频画面长按弹出的右键/扩展菜单（自动排除 YouTube）。
// @author       Wuzhenshi
// @match        http://*/*
// @match        https://*/*
// @exclude      https://youtube.com/*
// @exclude      https://*.youtube.com/*
// @exclude      https://youtu.be/*
// @exclude      https://*.youtube-nocookie.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const EXCLUDED = /(?:^|\.)(?:youtube\.com|youtu\.be|youtube-nocookie\.com)$/i;
  if (EXCLUDED.test(location.hostname)) return;

  // 若在 YouTube 页面的内嵌 iframe 中，也跳过
  if (window.top !== window) {
    try {
      const origins = location.ancestorOrigins;
      if (origins && origins.length > 0) {
        const topHost = new URL(origins[origins.length - 1]).hostname;
        if (EXCLUDED.test(topHost)) return;
      }
    } catch (_) {
      /* ignore */
    }
  }

  const GUARD_KEY = '__vlp_disable_contextmenu_v2__';
  if (window[GUARD_KEY]) return;
  window[GUARD_KEY] = true;

  const videoSurface = 'video, .mgp_eventCatcher';
  const keepMenu = [
    '[data-vf-ui]', '[data-ymfsp-ui]', 'a[href]', 'img', 'picture', 'button',
    'input', 'textarea', 'select', 'label', '[contenteditable]', '[role="textbox"]',
    '[role="slider"]', '[role="menu"]', '[role^="menuitem"]'
  ].join(', ');

  const blockContextMenu = (event) => {
    if (!event.cancelable || event.defaultPrevented) return;
    const path = event.composedPath().filter((node) => node?.nodeType === 1);
    const target = path[0];
    if (!target?.matches(videoSurface) || path.some((node) => node.matches(keepMenu))) return;
    if (target.localName !== 'video' && target.textContent.trim()) return;
    if (target.controls) {
      const rect = target.getBoundingClientRect();
      if (event.clientY >= rect.bottom - Math.min(54, rect.height * 0.27)) return;
    }
    event.preventDefault();
    if (event.defaultPrevented) event.stopImmediatePropagation();
  };

  const opts = { capture: true, passive: false };
  window.addEventListener('contextmenu', blockContextMenu, opts);
  document.addEventListener('contextmenu', blockContextMenu, opts);

  // 补充屏蔽视频与播放器蒙层的长按系统呼出提示（不影响网页正常滚动与输入框）
  const STYLE_ID = 'vlp-no-callout-style';
  const injectCalloutCSS = () => {
    try {
      if (document.getElementById(STYLE_ID)) return;
      const target = document.head || document.documentElement;
      if (!target) return;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = [
        'video {',
        '  -webkit-touch-callout: none !important;',
        '  -webkit-user-select: none !important;',
        '  user-select: none !important;',
        '}'
      ].join('\n');
      target.appendChild(style);
    } catch (_) {
      /* ignore */
    }
  };

  if (document.documentElement) {
    injectCalloutCSS();
  } else {
    document.addEventListener('DOMContentLoaded', injectCalloutCSS, { once: true });
  }
})();
