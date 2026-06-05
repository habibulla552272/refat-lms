// Dashboard page utilities

function renderStatCard(icon, label, value, colorClass) {
    return `
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center text-xl">
                <i class="${icon}"></i>
            </div>
            <div>
                <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">${label}</p>
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">${value}</h3>
            </div>
        </div>
    `;
}

function renderProgressBar(progress, colorClass = 'bg-indigo-600') {
    return `
        <div class="flex items-center gap-3">
            <div class="flex-grow bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                <div class="${colorClass} rounded-full h-2 transition-all duration-500" style="width: ${progress}%"></div>
            </div>
            <span class="text-xs font-bold text-slate-700 dark:text-slate-300 w-8">${progress}%</span>
        </div>
    `;
}
