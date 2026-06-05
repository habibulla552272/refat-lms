// Courses page utilities

function renderCourseCard(course, instructor, category) {
    return `
        <div class="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-700 transition duration-300 flex flex-col group">
            <div class="relative overflow-hidden aspect-video">
                <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                <div class="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-slate-800 dark:text-slate-200 shadow-sm">
                    ${course.level}
                </div>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded">
                        ${category}
                    </span>
                </div>
                
                <h3 class="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight">
                    <a href="course-details.html?id=${course.id}" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                        ${course.title}
                    </a>
                </h3>
                
                <div class="flex items-center gap-2 mb-3">
                    <img src="${instructor.image}" class="w-6 h-6 rounded-full" alt="${instructor.name}">
                    <span class="text-sm text-slate-500 dark:text-slate-400">${instructor.name}</span>
                </div>
                
                <div class="mt-auto border-t border-slate-100 dark:border-slate-700 pt-3 flex items-center justify-between">
                    <div class="flex items-center gap-1">
                        <span class="text-yellow-400 font-bold text-sm">${course.rating}</span>
                        <i class="fa-solid fa-star text-yellow-400 text-xs"></i>
                        <span class="text-xs text-slate-500 dark:text-slate-400 ml-1">(${course.reviews.toLocaleString()})</span>
                    </div>
                    <div class="font-bold text-lg text-slate-900 dark:text-white">
                        ${formatCurrency(course.price)}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function filterCourses(allCourses, { searchTerm = '', categoryIds = [], levels = [] } = {}) {
    let filtered = [...allCourses];
    
    if (searchTerm) {
        filtered = filtered.filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    if (categoryIds.length > 0) {
        filtered = filtered.filter(c => categoryIds.includes(c.categoryId));
    }
    
    if (levels.length > 0) {
        filtered = filtered.filter(c => levels.includes(c.level));
    }
    
    return filtered;
}
