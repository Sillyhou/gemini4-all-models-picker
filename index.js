/**
 * Gemini 4 全系列模型补丁（含 Helium 及 3.8-flash）
 *
 * 动态向 Vertex AI 与 Google AI Studio 下拉框中注入选项。
 */

const EXTRA_MODELS = {
    model_vertexai_select: [
        ['Gemini 4', 'gemini-helium'],
        ['Gemini 4', 'gemini-4-helium'],
        ['Gemini 4', 'gemini-4-carbon'],
        ['Gemini 4', 'gemini-4-neon'],
        ['Gemini 4', 'gemini-4-hydrogen'],
        ['Gemini 4', 'gemini-4-argon'],
        ['Gemini 3.8', 'gemini-3.8-flash'],
    ],
    model_google_select: [
        ['Gemini 4', 'gemini-helium'],
        ['Gemini 4', 'gemini-4-helium'],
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
            const groupsToInsert = Array.from(newGroups.values());
            select.prepend(...groupsToInsert);
        }
    }
}

injectModels();

document.addEventListener('DOMContentLoaded', injectModels);
window.addEventListener('load', injectModels);
setTimeout(injectModels, 1000);
setTimeout(injectModels, 3000);
