/**
 * Gemini 4 全系列模型补丁
 *
 * 手机端 SillyDroid 的 index.html 位于只读/私有打包环境中无法直接修改。
 * 本扩展在前端界面加载时，动态向 Vertex AI 与 Google AI Studio 下拉框中
 * 注入 Gemini 4 系列（Carbon / Neon / Hydrogen / Argon）及 3.8-flash 选项，
 * 使其能够正常被选中并持久化保存到设置中。
 */

const EXTRA_MODELS = {
    model_vertexai_select: [
        ['Gemini 4', 'gemini-4-carbon'],
        ['Gemini 4', 'gemini-4-neon'],
        ['Gemini 4', 'gemini-4-hydrogen'],
        ['Gemini 4', 'gemini-4-argon'],
        ['Gemini 3.8', 'gemini-3.8-flash'],
    ],
    model_google_select: [
        ['Gemini 4', 'gemini-4-carbon'],
        ['Gemini 4', 'gemini-4-neon'],
        ['Gemini 4', 'gemini-4-hydrogen'],
        ['Gemini 4', 'gemini-4-argon'],
        ['Gemini 3.8', 'gemini-3.8-flash'],
    ],
};

function injectModels() {
    for (const [selectId, models] of Object.entries(EXTRA_MODELS)) {
        const select = document.getElementById(selectId);

        if (!select) {
            continue;
        }

        const newGroups = new Map();

        for (const [groupLabel, value] of models) {
            // 已有此模型则跳过
            if (select.querySelector(`option[value="${value}"]`)) {
                continue;
            }

            let group = newGroups.get(groupLabel);
            if (!group) {
                group = document.createElement('optgroup');
                group.label = groupLabel;
                group.dataset.gemini4Picker = '1';
                newGroups.set(groupLabel, group);
            }

            const option = document.createElement('option');
            option.value = value;
            option.textContent = value;
            group.append(option);
        }

        if (newGroups.size > 0) {
            // 倒序插入，保证 Gemini 4 在最顶部
            const groupsToInsert = Array.from(newGroups.values());
            select.prepend(...groupsToInsert);
        }
    }
}

// 模块导入时执行
injectModels();

// 页面加载各阶段兜底执行
document.addEventListener('DOMContentLoaded', injectModels);
window.addEventListener('load', injectModels);
setTimeout(injectModels, 1000);
setTimeout(injectModels, 3000);
