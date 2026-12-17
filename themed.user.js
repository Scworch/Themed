// ==UserScript==
// @name         Themed — тёмная тема для сайтов
// @namespace    https://github.com/Scworch/Themed
// @version      1.0.2
// @description  Включает графитовую тёмную тему для FunPay и выбранных сайтов.
// @author       Scworch
// @match        *://*/*
// @updateURL    https://raw.githubusercontent.com/Scworch/Themed/main/themed.user.js
// @downloadURL  https://raw.githubusercontent.com/Scworch/Themed/main/themed.user.js
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(() => {
    'use strict';

    const hostname = location.hostname.toLowerCase();
    const isFunPay = hostname === 'funpay.com' || hostname.endsWith('.funpay.com');
    const settingKey = `enabled:${hostname}`;
    let enabled = GM_getValue(settingKey, isFunPay);

    const styles = `
        html[data-themed-enabled="true"] {
            color-scheme: dark;
            --themed-bg: #1b1b1b;
            --themed-surface: #242424;
            --themed-raised: #2c2c2c;
            --themed-text: #e6e6e6;
            --themed-muted: #b8b8b8;
            --themed-border: #3a3a3a;
            --themed-link: #8ab4f8;
            --themed-accent: #4384d0;
        }

        html[data-themed-enabled="true"] {
            background-color: var(--themed-bg) !important;
        }

        html[data-themed-enabled="true"] body {
            background-color: var(--themed-bg) !important;
            color: var(--themed-text) !important;
        }

        html[data-themed-enabled="true"] :is(h1, h2, h3, h4, h5, h6, p, label, small, strong, b, dt, dd, li, th, td, figcaption, blockquote) {
            color: inherit;
        }

        html[data-themed-enabled="true"] a {
            color: var(--themed-link);
        }

        html[data-themed-enabled="true"] :is(input, textarea, select, option) {
            color: var(--themed-text) !important;
            background-color: var(--themed-raised) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] :is(input, textarea, select)::placeholder {
            color: var(--themed-muted);
        }

        html[data-themed-enabled="true"] :is(button, [role="button"], .button, .btn) {
            color: var(--themed-text);
            border-color: var(--themed-border);
        }

        html[data-themed-enabled="true"] :is(header, nav, footer, aside, dialog, [role="main"], [role="dialog"], [role="menu"], [role="listbox"], [class~="card"], [class~="panel"], [class~="modal"], [class~="popover"], [class~="dropdown-menu"], [class~="well"], [class~="list-group-item"], [class*="bg-white"], [class*="bg-light"], [class*="surface"]) {
            color: var(--themed-text);
            background-color: var(--themed-surface);
            border-color: var(--themed-border);
        }

        html[data-themed-enabled="true"] :is(hr, table, th, td, fieldset) {
            border-color: var(--themed-border);
        }

        html[data-themed-enabled="true"] :is(tr, li, [class~="card"], [class~="panel"], [class~="modal"], [class~="popover"], [class~="list-group-item"]):hover {
            border-color: var(--themed-border);
        }

        html[data-themed-enabled="true"] img,
        html[data-themed-enabled="true"] video,
        html[data-themed-enabled="true"] canvas,
        html[data-themed-enabled="true"] svg {
            color-scheme: normal;
        }

        html[data-themed-enabled="true"] .wrapper,
        html[data-themed-enabled="true"] .wrapper-content {
            background-color: var(--themed-bg) !important;
            color: var(--themed-text) !important;
        }

        html[data-themed-enabled="true"] header,
        html[data-themed-enabled="true"] #header,
        html[data-themed-enabled="true"] .navbar,
        html[data-themed-enabled="true"] .wrapper-footer,
        html[data-themed-enabled="true"] .footer-block {
            color: var(--themed-text) !important;
            background-color: var(--themed-bg) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] #footer {
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .bg-light-color #header,
        html[data-themed-enabled="true"] .bg-light-color .wrapper-footer {
            color: var(--themed-text) !important;
            background-color: var(--themed-bg) !important;
        }

        html[data-themed-enabled="true"] .navbar-default,
        html[data-themed-enabled="true"] .navbar-default .navbar-collapse,
        html[data-themed-enabled="true"] .navbar-default .navbar-form,
        html[data-themed-enabled="true"] .dropdown-menu,
        html[data-themed-enabled="true"] .modal-content,
        html[data-themed-enabled="true"] .panel,
        html[data-themed-enabled="true"] .panel-heading,
        html[data-themed-enabled="true"] .panel-footer,
        html[data-themed-enabled="true"] .well,
        html[data-themed-enabled="true"] .list-group-item,
        html[data-themed-enabled="true"] .content-with-cd-wide,
        html[data-themed-enabled="true"] .offer {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .navbar-default a,
        html[data-themed-enabled="true"] .navbar-default .navbar-nav > li > a,
        html[data-themed-enabled="true"] .navbar-default .navbar-brand,
        html[data-themed-enabled="true"] .dropdown-menu > li > a {
            color: var(--themed-muted) !important;
        }

        html[data-themed-enabled="true"] .navbar-default a:hover,
        html[data-themed-enabled="true"] .navbar-default .navbar-nav > li > a:hover,
        html[data-themed-enabled="true"] .dropdown-menu > li > a:hover {
            color: var(--themed-text) !important;
            background-color: var(--themed-raised) !important;
        }

        html[data-themed-enabled="true"] .nav-tabs {
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .nav-tabs > li > a,
        html[data-themed-enabled="true"] .nav-tabs > li > a:hover,
        html[data-themed-enabled="true"] .nav-tabs > li > a:focus {
            color: var(--themed-muted) !important;
            background-color: transparent !important;
            border-color: transparent !important;
        }

        html[data-themed-enabled="true"] .nav-tabs > li.active > a,
        html[data-themed-enabled="true"] .nav-tabs > li.active > a:hover,
        html[data-themed-enabled="true"] .nav-tabs > li.active > a:focus {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
            border-bottom-color: var(--themed-surface) !important;
        }

        html[data-themed-enabled="true"] .promo-games,
        html[data-themed-enabled="true"] .promo-game-list,
        html[data-themed-enabled="true"] .content-lots,
        html[data-themed-enabled="true"] .content-promo,
        html[data-themed-enabled="true"] .content-with-cd,
        html[data-themed-enabled="true"] .page-content-full,
        html[data-themed-enabled="true"] .filter-container,
        html[data-themed-enabled="true"] .showcase-filters {
            color: var(--themed-text) !important;
            background-color: var(--themed-bg) !important;
        }

        html[data-themed-enabled="true"] .promo-game-item,
        html[data-themed-enabled="true"] .tc,
        html[data-themed-enabled="true"] .tc-header,
        html[data-themed-enabled="true"] .tc-item,
        html[data-themed-enabled="true"] .counter-item,
        html[data-themed-enabled="true"] .counter-item:not(.active),
        html[data-themed-enabled="true"] .form-control-box,
        html[data-themed-enabled="true"] .cd .spacer {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .promo-game-item:hover,
        html[data-themed-enabled="true"] .tc-item:hover,
        html[data-themed-enabled="true"] .tc.table-hover .tc-item.active:hover {
            background-color: var(--themed-raised) !important;
        }

        html[data-themed-enabled="true"] .game-title,
        html[data-themed-enabled="true"] .promo-game-list-title,
        html[data-themed-enabled="true"] .tc-desc,
        html[data-themed-enabled="true"] .tc-user,
        html[data-themed-enabled="true"] .tc-price,
        html[data-themed-enabled="true"] .media-user-info {
            color: var(--themed-muted) !important;
        }

        html[data-themed-enabled="true"] .nav-abc,
        html[data-themed-enabled="true"] .promo-cd,
        html[data-themed-enabled="true"] .cd-container {
            color: var(--themed-text) !important;
        }

        html[data-themed-enabled="true"] .form-control,
        html[data-themed-enabled="true"] .form-control:focus,
        html[data-themed-enabled="true"] .btn-default,
        html[data-themed-enabled="true"] .btn-default:hover,
        html[data-themed-enabled="true"] .btn-default:focus,
        html[data-themed-enabled="true"] .btn-gray,
        html[data-themed-enabled="true"] .btn-gray:hover,
        html[data-themed-enabled="true"] .btn-gray:focus,
        html[data-themed-enabled="true"] .form-control-box {
            color: var(--themed-text) !important;
            background-color: var(--themed-raised) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .btn-primary,
        html[data-themed-enabled="true"] .btn-primary:hover,
        html[data-themed-enabled="true"] .btn-primary:focus {
            color: #fff !important;
            background-color: var(--themed-accent) !important;
            border-color: var(--themed-accent) !important;
        }

        html[data-themed-enabled="true"] .table,
        html[data-themed-enabled="true"] .table > thead > tr > th,
        html[data-themed-enabled="true"] .table > tbody > tr > td,
        html[data-themed-enabled="true"] .table > tbody > tr > th,
        html[data-themed-enabled="true"] .tc.table-hover .tc-item,
        html[data-themed-enabled="true"] .table-striped > tbody > tr:nth-of-type(odd) {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .table-hover > tbody > tr:hover,
        html[data-themed-enabled="true"] .tc.table-hover .tc-item:hover {
            background-color: var(--themed-raised) !important;
        }

        html[data-themed-enabled="true"] .alert-info,
        html[data-themed-enabled="true"] .alert-success,
        html[data-themed-enabled="true"] .alert-warning,
        html[data-themed-enabled="true"] .alert-danger {
            color: var(--themed-text) !important;
            background-color: var(--themed-raised) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .chat,
        html[data-themed-enabled="true"] .chat-contacts,
        html[data-themed-enabled="true"] .chat-detail,
        html[data-themed-enabled="true"] .chat-message-container,
        html[data-themed-enabled="true"] .chat-message-list,
        html[data-themed-enabled="true"] .chat-empty,
        html[data-themed-enabled="true"] .chat-header,
        html[data-themed-enabled="true"] .chat-form,
        html[data-themed-enabled="true"] .chat-panel-mobile,
        html[data-themed-enabled="true"] .chat-promo,
        html[data-themed-enabled="true"] .chat-img,
        html[data-themed-enabled="true"] .chat-message-list-date .inside,
        html[data-themed-enabled="true"] .attachments-item,
        html[data-themed-enabled="true"] .review-item-answer,
        html[data-themed-enabled="true"] .review-compiled-reply,
        html[data-themed-enabled="true"] .review-compiled-review,
        html[data-themed-enabled="true"] .social-login-item {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .chat-message-list-date,
        html[data-themed-enabled="true"] .chat-msg-date,
        html[data-themed-enabled="true"] .chat-msg-meta,
        html[data-themed-enabled="true"] .chat-not-selected-info {
            color: var(--themed-muted) !important;
        }

        html[data-themed-enabled="true"] .chat-message-list-date::before {
            background-color: var(--themed-border) !important;
        }

        html[data-themed-enabled="true"] .custom-scroll::-webkit-scrollbar,
        html[data-themed-enabled="true"] .chat-message-list::-webkit-scrollbar,
        html[data-themed-enabled="true"] .chat-empty::-webkit-scrollbar,
        html[data-themed-enabled="true"] .chat-form-input .form-control::-webkit-scrollbar,
        html[data-themed-enabled="true"] .chat-form-input .hiddendiv::-webkit-scrollbar {
            background-color: var(--themed-bg) !important;
        }

        html[data-themed-enabled="true"] .custom-scroll::-webkit-scrollbar-thumb,
        html[data-themed-enabled="true"] .chat-message-list::-webkit-scrollbar-thumb,
        html[data-themed-enabled="true"] .chat-empty::-webkit-scrollbar-thumb,
        html[data-themed-enabled="true"] .chat-form-input .form-control::-webkit-scrollbar-thumb,
        html[data-themed-enabled="true"] .chat-form-input .hiddendiv::-webkit-scrollbar-thumb {
            background-color: #5a5a5a !important;
        }

        html[data-themed-enabled="true"] [class*="cookie"] {
            color: var(--themed-text) !important;
            background-color: var(--themed-surface) !important;
            border-color: var(--themed-border) !important;
        }

        #themed-site-toggle {
            all: initial;
            position: fixed !important;
            right: 18px !important;
            bottom: 18px !important;
            z-index: 2147483647 !important;
            width: 44px !important;
            height: 44px !important;
        }
    `;

    GM_addStyle(styles);

    function updatePage() {
        if (document.documentElement) {
            document.documentElement.setAttribute('data-themed-enabled', String(enabled));
        }
    }

    function updateButton(button) {
        button.textContent = enabled ? '☾' : '◐';
        button.title = enabled ? 'Отключить тёмную тему на этом сайте' : 'Включить тёмную тему на этом сайте';
        button.setAttribute('aria-label', button.title);
        button.setAttribute('aria-pressed', String(enabled));
    }

    function toggleTheme(button) {
        enabled = !enabled;
        GM_setValue(settingKey, enabled);
        updatePage();
        if (button) updateButton(button);
    }

    GM_registerMenuCommand('Переключить тему на этом сайте', () => toggleTheme(controlButton));

    let controlButton;
    function addControl() {
        if (document.getElementById('themed-site-toggle')) return;

        const host = document.createElement('div');
        host.id = 'themed-site-toggle';
        const shadow = host.attachShadow({ mode: 'closed' });
        const button = document.createElement('button');
        button.type = 'button';
        button.style.cssText = [
            'width:44px',
            'height:44px',
            'padding:0',
            'border:1px solid #3a3a3a',
            'border-radius:50%',
            'background:#242424',
            'color:#e6e6e6',
            'box-shadow:0 4px 16px #0006',
            'font:20px/1 system-ui,sans-serif',
            'cursor:pointer'
        ].join(';');
        button.addEventListener('click', () => toggleTheme(button));
        const buttonStyle = document.createElement('style');
        buttonStyle.textContent = 'button:focus-visible{outline:2px solid #8ab4f8;outline-offset:3px}';
        shadow.append(buttonStyle, button);
        controlButton = button;
        updateButton(button);
        document.body.append(host);
    }

    updatePage();
    if (document.body) {
        addControl();
    } else {
        document.addEventListener('DOMContentLoaded', addControl, { once: true });
    }
})();
