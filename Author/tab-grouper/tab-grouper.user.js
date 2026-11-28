// ==UserScript==
// @name         标签分组助手
// @namespace    tab-grouper
// @version      1.0.0
// @updateURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/tab-grouper/tab-grouper.user.js
// @downloadURL  https://raw.githubusercontent.com/Jimmy88666888/Script-updated/main/Author/tab-grouper/tab-grouper.user.js
// @description  按自定义规则自动给浏览器标签页分组，支持标题前缀标记、页面彩色标识、规则配置面板
// @author       You
// @match        *://*/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // ===== 配置存储 =====
    const STORAGE_KEY = 'tab_grouper_rules';
    const COLORS = [
        { name: '自动', value: 'auto', css: '' },
        { name: '灰色', value: 'grey', css: '#9aa0a6' },
        { name: '蓝色', value: 'blue', css: '#4285f4' },
        { name: '红色', value: 'red', css: '#ea4335' },
        { name: '黄色', value: 'yellow', css: '#fbbc04' },
        { name: '绿色', value: 'green', css: '#34a853' },
        { name: '粉色', value: 'pink', css: '#ff63b8' },
        { name: '紫色', value: 'purple', css: '#a142f4' },
        { name: '青色', value: 'cyan', css: '#24c1e0' }
    ];

    const MATCH_TYPES = [
        { name: '域名部分', value: 'domain' },
        { name: '完整网址', value: 'url' },
        { name: '页面标题', value: 'title' }
    ];

    const MATCH_OPS = [
        { name: '包含', value: 'contains' },
        { name: '等于', value: 'equals' },
        { name: '开头是', value: 'startsWith' },
        { name: '结尾是', value: 'endsWith' },
        { name: '正则匹配', value: 'regex' }
    ];

    function getRules() {
        try {
            return JSON.parse(GM_getValue(STORAGE_KEY, '[]'));
        } catch {
            return [];
        }
    }

    function saveRules(rules) {
        GM_setValue(STORAGE_KEY, JSON.stringify(rules));
    }

    // ===== 匹配逻辑 =====
    function matchesRule(rule, url, domain, title) {
        return rule.conditions.every(cond => {
            let target;
            switch (cond.type) {
                case 'domain': target = domain; break;
                case 'url': target = url; break;
                case 'title': target = title; break;
                default: target = domain;
            }
            const val = cond.value || '';
            switch (cond.op) {
                case 'contains': return target.includes(val);
                case 'equals': return target === val;
                case 'startsWith': return target.startsWith(val);
                case 'endsWith': return target.endsWith(val);
                case 'regex':
                    try { return new RegExp(val).test(target); }
                    catch { return false; }
                default: return target.includes(val);
            }
        });
    }

    function getColorStyle(colorValue, index) {
        const found = COLORS.find(c => c.value === colorValue);
        if (found && found.css) return found.css;
        // auto: 根据规则索引循环分配
        const autoColors = ['#4285f4', '#ea4335', '#34a853', '#fbbc04', '#a142f4', '#ff63b8', '#24c1e0'];
        return autoColors[index % autoColors.length];
    }

    // ===== 页面标记 =====
    let originalTitle = document.title;
    let appliedGroup = null;

    function applyGroup() {
        const url = location.href;
        const domain = location.hostname;
        const title = document.title;
        const rules = getRules();

        // 找到第一个匹配的规则
        let matched = null;
        for (let i = 0; i < rules.length; i++) {
            if (matchesRule(rules[i], url, domain, title)) {
                matched = { rule: rules[i], index: i };
                break;
            }
        }

        // 移除旧的标题前缀
        if (appliedGroup && originalTitle) {
            if (document.title.startsWith(`[${appliedGroup.name}] `)) {
                document.title = originalTitle;
            }
        }

        // 移除旧的顶部条
        const oldBar = document.getElementById('tab-grouper-bar');
        if (oldBar) oldBar.remove();

        if (matched) {
            appliedGroup = matched.rule;
            const color = getColorStyle(matched.rule.color, matched.index);

            // 修改标题（标签栏可见）
            if (!originalTitle) originalTitle = document.title;
            const prefix = `[${matched.rule.groupName}] `;
            if (!document.title.startsWith(prefix)) {
                document.title = prefix + originalTitle;
            }

            // 注入顶部彩色条
            const bar = document.createElement('div');
            bar.id = 'tab-grouper-bar';
            bar.style.cssText = `
                position: fixed;
                top: 0; left: 0; right: 0;
                height: 4px;
                background: ${color};
                z-index: 2147483647;
                pointer-events: none;
                transition: opacity 0.3s;
            `;
            // 如果页面有内容再插入，避免 document-start 时 body 不存在
            if (document.body) {
                document.body.appendChild(bar);
            } else {
                document.addEventListener('DOMContentLoaded', () => {
                    if (!document.getElementById('tab-grouper-bar')) {
                        document.body.appendChild(bar);
                    }
                });
            }
        } else {
            appliedGroup = null;
        }
    }

    // 监听标题变化（SPA 应用）
    const titleObserver = new MutationObserver(() => {
        if (document.title !== originalTitle && !document.title.startsWith('[')) {
            originalTitle = document.title;
            applyGroup();
        }
    });

    // ===== 配置面板 =====
    function openConfigPanel() {
        const existing = document.getElementById('tab-grouper-config');
        if (existing) { existing.remove(); return; }

        const rules = getRules();

        const modal = document.createElement('div');
        modal.id = 'tab-grouper-config';
        modal.innerHTML = `
            <div class="tg-overlay">
                <div class="tg-panel">
                    <div class="tg-header">
                        <h2>标签分组规则</h2>
                        <button class="tg-close" title="关闭">×</button>
                    </div>
                    <div class="tg-body">
                        <div class="tg-toolbar">
                            <button class="tg-btn tg-btn-primary" id="tg-add-rule">+ 新建规则</button>
                            <span class="tg-hint">共 ${rules.length} 条规则，按顺序匹配，命中即停</span>
                        </div>
                        <div class="tg-rules-list">
                            ${rules.length === 0 ? '<div class="tg-empty">暂无规则，点击上方按钮创建</div>' : ''}
                            ${rules.map((rule, idx) => renderRuleItem(rule, idx)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        bindPanelEvents(modal);
    }

    function renderRuleItem(rule, index) {
        const colorHex = getColorStyle(rule.color, index);
        const conds = rule.conditions || [{ type: 'domain', op: 'contains', value: '' }];
        return `
            <div class="tg-rule-card" data-index="${index}">
                <div class="tg-rule-header">
                    <div class="tg-rule-color" style="background:${colorHex}"></div>
                    <div class="tg-rule-info">
                        <div class="tg-rule-name">${escapeHtml(rule.name || '未命名规则')}</div>
                        <div class="tg-rule-group">分组：${escapeHtml(rule.groupName || '-')}</div>
                    </div>
                    <div class="tg-rule-actions">
                        <button class="tg-iconbtn tg-edit" title="编辑" data-action="edit">✎</button>
                        <button class="tg-iconbtn tg-up" title="上移" ${index === 0 ? 'disabled' : ''} data-action="up">↑</button>
                        <button class="tg-iconbtn tg-down" title="下移" data-action="down">↓</button>
                        <button class="tg-iconbtn tg-delete" title="删除" data-action="delete">🗑</button>
                    </div>
                </div>
                <div class="tg-conditions">
                    ${conds.map((c, ci) => `
                        <span class="tg-cond-tag">
                            ${MATCH_TYPES.find(t=>t.value===c.type)?.name||'域名'} ${MATCH_OPS.find(o=>o.value===c.op)?.name||'包含'} "${escapeHtml(c.value)}"
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
    }

    function openRuleEditor(ruleIndex = -1) {
        const rules = getRules();
        const rule = ruleIndex >= 0 ? rules[ruleIndex] : {
            name: '',
            groupName: '',
            color: 'auto',
            conditions: [{ type: 'domain', op: 'contains', value: '' }]
        };
        const isNew = ruleIndex < 0;

        const editor = document.createElement('div');
        editor.id = 'tab-grouper-editor';
        editor.innerHTML = `
            <div class="tg-overlay">
                <div class="tg-panel tg-panel-editor">
                    <div class="tg-header">
                        <h2>${isNew ? '新建规则' : '编辑规则'}</h2>
                        <button class="tg-close" title="关闭">×</button>
                    </div>
                    <div class="tg-body">
                        <div class="tg-form-row">
                            <label>规则名称</label>
                            <input type="text" class="tg-input" id="tg-f-name" placeholder="描述你的规则" value="${escapeHtml(rule.name)}">
                        </div>
                        <div class="tg-form-row tg-form-row2">
                            <div>
                                <label>分组名称</label>
                                <input type="text" class="tg-input" id="tg-f-group" placeholder="一个尽量短的名字" value="${escapeHtml(rule.groupName)}">
                            </div>
                            <div>
                                <label>分组颜色</label>
                                <select class="tg-select" id="tg-f-color">
                                    ${COLORS.map(c => `<option value="${c.value}" ${rule.color===c.value?'selected':''}>${c.name}</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="tg-form-section">
                            <label>匹配规则 <span class="tg-sub">（可添加多条，需全部满足）</span></label>
                            <div class="tg-cond-list" id="tg-cond-list">
                                ${rule.conditions.map((c, i) => renderCondRow(c, i)).join('')}
                            </div>
                            <button class="tg-btn tg-btn-ghost" id="tg-add-cond">+ 添加匹配条件</button>
                        </div>
                        <div class="tg-form-footer">
                            <button class="tg-btn" id="tg-cancel">取消</button>
                            <button class="tg-btn tg-btn-primary" id="tg-save">保存</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(editor);
        bindEditorEvents(editor, ruleIndex);
    }

    function renderCondRow(cond, index) {
        return `
            <div class="tg-cond-row" data-ci="${index}">
                <select class="tg-select tg-s-type">
                    ${MATCH_TYPES.map(t => `<option value="${t.value}" ${cond.type===t.value?'selected':''}>${t.name}</option>`).join('')}
                </select>
                <select class="tg-select tg-s-op">
                    ${MATCH_OPS.map(o => `<option value="${o.value}" ${cond.op===o.value?'selected':''}>${o.name}</option>`).join('')}
                </select>
                <input type="text" class="tg-input tg-i-val" placeholder="匹配值" value="${escapeHtml(cond.value)}">
                <button class="tg-iconbtn tg-rm-cond" title="删除条件">−</button>
            </div>
        `;
    }

    function bindPanelEvents(modal) {
        modal.querySelector('.tg-close').onclick = () => modal.remove();
        modal.querySelector('.tg-overlay').onclick = (e) => { if (e.target === e.currentTarget) modal.remove(); };
        modal.querySelector('#tg-add-rule').onclick = () => openRuleEditor(-1);

        modal.querySelectorAll('.tg-rule-card').forEach(card => {
            const idx = parseInt(card.dataset.index);
            card.querySelectorAll('[data-action]').forEach(btn => {
                btn.onclick = () => {
                    const action = btn.dataset.action;
                    const rules = getRules();
                    if (action === 'edit') {
                        openRuleEditor(idx);
                        modal.remove();
                    } else if (action === 'delete') {
                        if (confirm('确定删除这条规则？')) {
                            rules.splice(idx, 1);
                            saveRules(rules);
                            refreshPanel();
                            applyGroup();
                        }
                    } else if (action === 'up') {
                        if (idx > 0) {
                            [rules[idx-1], rules[idx]] = [rules[idx], rules[idx-1]];
                            saveRules(rules);
                            refreshPanel();
                            applyGroup();
                        }
                    } else if (action === 'down') {
                        if (idx < rules.length - 1) {
                            [rules[idx], rules[idx+1]] = [rules[idx+1], rules[idx]];
                            saveRules(rules);
                            refreshPanel();
                            applyGroup();
                        }
                    }
                };
            });
        });
    }

    function bindEditorEvents(editor, ruleIndex) {
        editor.querySelector('.tg-close').onclick = () => editor.remove();
        editor.querySelector('.tg-overlay').onclick = (e) => { if (e.target === e.currentTarget) editor.remove(); };
        editor.querySelector('#tg-cancel').onclick = () => editor.remove();

        editor.querySelector('#tg-add-cond').onclick = () => {
            const list = editor.querySelector('#tg-cond-list');
            const div = document.createElement('div');
            div.innerHTML = renderCondRow({ type: 'domain', op: 'contains', value: '' }, list.children.length);
            list.appendChild(div.firstElementChild);
            bindCondRow(list.lastElementChild);
        };

        editor.querySelectorAll('.tg-cond-row').forEach(bindCondRow);

        editor.querySelector('#tg-save').onclick = () => {
            const name = editor.querySelector('#tg-f-name').value.trim();
            const groupName = editor.querySelector('#tg-f-group').value.trim();
            const color = editor.querySelector('#tg-f-color').value;

            if (!name) { alert('请填写规则名称'); return; }
            if (!groupName) { alert('请填写分组名称'); return; }

            const conditions = [];
            editor.querySelectorAll('.tg-cond-row').forEach(row => {
                const type = row.querySelector('.tg-s-type').value;
                const op = row.querySelector('.tg-s-op').value;
                const value = row.querySelector('.tg-i-val').value.trim();
                if (value) conditions.push({ type, op, value });
            });

            if (conditions.length === 0) { alert('至少添加一条匹配规则'); return; }

            const rules = getRules();
            const newRule = { name, groupName, color, conditions };
            if (ruleIndex >= 0) {
                rules[ruleIndex] = newRule;
            } else {
                rules.push(newRule);
            }
            saveRules(rules);
            editor.remove();
            refreshPanel();
            applyGroup();
        };
    }

    function bindCondRow(row) {
        row.querySelector('.tg-rm-cond').onclick = () => {
            if (document.querySelectorAll('.tg-cond-row').length > 1) {
                row.remove();
            } else {
                alert('至少需要保留一条匹配规则');
            }
        };
    }

    function refreshPanel() {
        const modal = document.getElementById('tab-grouper-config');
        if (!modal) return;
        const rules = getRules();
        const list = modal.querySelector('.tg-rules-list');
        list.innerHTML = rules.length === 0
            ? '<div class="tg-empty">暂无规则，点击上方按钮创建</div>'
            : rules.map((r, i) => renderRuleItem(r, i)).join('');
        modal.querySelector('.tg-hint').textContent = `共 ${rules.length} 条规则，按顺序匹配，命中即停`;
        bindPanelEvents(modal);
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    // ===== 样式 =====
    GM_addStyle(`
        #tab-grouper-config, #tab-grouper-editor {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        .tg-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.45);
            z-index: 2147483646;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: tgFadeIn 0.15s ease;
        }
        @keyframes tgFadeIn { from { opacity:0; } to { opacity:1; } }
        .tg-panel {
            background: #fff;
            border-radius: 8px;
            width: 640px;
            max-width: 92vw;
            max-height: 85vh;
            display: flex;
            flex-direction: column;
            box-shadow: 0 8px 32px rgba(0,0,0,0.25);
            animation: tgSlideUp 0.2s ease;
        }
        @keyframes tgSlideUp { from { transform:translateY(20px); opacity:0; } to { transform:translateY(0); opacity:1; } }
        .tg-panel-editor { width: 560px; }
        .tg-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 20px;
            border-bottom: 1px solid #e8eaed;
        }
        .tg-header h2 { margin: 0; font-size: 18px; font-weight: 600; color: #202124; }
        .tg-close {
            background: none; border: none; font-size: 24px; color: #5f6368;
            cursor: pointer; line-height: 1; padding: 0 4px;
        }
        .tg-close:hover { color: #202124; }
        .tg-body {
            padding: 16px 20px;
            overflow-y: auto;
        }
        .tg-toolbar {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
        }
        .tg-hint { color: #5f6368; font-size: 13px; }
        .tg-empty {
            text-align: center;
            padding: 40px 20px;
            color: #9aa0a6;
            font-size: 14px;
        }
        .tg-rules-list {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .tg-rule-card {
            border: 1px solid #dadce0;
            border-radius: 6px;
            padding: 12px 14px;
            background: #fafafa;
            transition: box-shadow 0.15s;
        }
        .tg-rule-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
        .tg-rule-header {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .tg-rule-color {
            width: 12px; height: 12px;
            border-radius: 50%;
            flex-shrink: 0;
        }
        .tg-rule-info { flex: 1; min-width: 0; }
        .tg-rule-name { font-weight: 600; font-size: 14px; color: #202124; }
        .tg-rule-group { font-size: 12px; color: #5f6368; margin-top: 2px; }
        .tg-rule-actions { display: flex; gap: 4px; }
        .tg-iconbtn {
            background: #fff;
            border: 1px solid #dadce0;
            border-radius: 4px;
            width: 26px; height: 26px;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; font-size: 13px; color: #5f6368;
            padding: 0;
        }
        .tg-iconbtn:hover { background: #f1f3f4; color: #202124; }
        .tg-iconbtn:disabled { opacity: 0.3; cursor: not-allowed; }
        .tg-iconbtn.tg-delete:hover { background: #fce8e6; color: #ea4335; border-color: #ea4335; }
        .tg-conditions { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px; }
        .tg-cond-tag {
            font-size: 12px;
            background: #e8f0fe;
            color: #1967d2;
            padding: 3px 8px;
            border-radius: 4px;
        }

        /* 表单 */
        .tg-form-row { margin-bottom: 14px; }
        .tg-form-row label {
            display: block;
            font-size: 13px;
            font-weight: 500;
            color: #3c4043;
            margin-bottom: 6px;
        }
        .tg-form-row2 {
            display: grid;
            grid-template-columns: 1fr 140px;
            gap: 12px;
        }
        .tg-input, .tg-select {
            width: 100%;
            padding: 8px 10px;
            border: 1px solid #dadce0;
            border-radius: 4px;
            font-size: 14px;
            color: #202124;
            background: #fff;
            box-sizing: border-box;
            font-family: inherit;
        }
        .tg-input:focus, .tg-select:focus {
            outline: none;
            border-color: #4285f4;
            box-shadow: 0 0 0 2px rgba(66,133,244,0.15);
        }
        .tg-form-section {
            border-top: 1px solid #e8eaed;
            padding-top: 14px;
            margin-top: 4px;
        }
        .tg-sub { font-weight: 400; color: #9aa0a6; font-size: 12px; }
        .tg-cond-list { display: flex; flex-direction: column; gap: 8px; margin: 10px 0; }
        .tg-cond-row {
            display: grid;
            grid-template-columns: 120px 100px 1fr 28px;
            gap: 6px;
            align-items: center;
        }
        .tg-rm-cond { color: #ea4335; }
        .tg-form-footer {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
            margin-top: 16px;
            padding-top: 14px;
            border-top: 1px solid #e8eaed;
        }

        /* 按钮 */
        .tg-btn {
            padding: 8px 16px;
            border-radius: 4px;
            font-size: 13px;
            cursor: pointer;
            border: 1px solid #dadce0;
            background: #fff;
            color: #3c4043;
            font-family: inherit;
            transition: all 0.15s;
        }
        .tg-btn:hover { background: #f1f3f4; }
        .tg-btn-primary {
            background: #1a73e8;
            color: #fff;
            border-color: #1a73e8;
        }
        .tg-btn-primary:hover { background: #1557b0; }
        .tg-btn-ghost {
            background: transparent;
            border-style: dashed;
            color: #5f6368;
        }
        .tg-btn-ghost:hover { background: #f1f3f4; color: #202124; }
    `);

    // ===== 初始化 =====
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            titleObserver.observe(document.querySelector('title'), { childList: true });
            applyGroup();
        });
    } else {
        titleObserver.observe(document.querySelector('title'), { childList: true });
        applyGroup();
    }

    // 注册菜单
    GM_registerMenuCommand('标签分组规则', openConfigPanel);

})();
