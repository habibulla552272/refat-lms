// Main application configuration for Tailwind CDN

tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
};

// Global Data Accessers
// Assuming data scripts are loaded before this script
const getCourses = () => typeof coursesData !== 'undefined' ? coursesData : [];
const getCategories = () => typeof categoriesData !== 'undefined' ? categoriesData : [];
const getInstructors = () => typeof instructorsData !== 'undefined' ? instructorsData : [];
const getReviews = () => typeof reviewsData !== 'undefined' ? reviewsData : [];
const getStudents = () => typeof studentsData !== 'undefined' ? studentsData : [];

// Helper functions
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const generateStars = (rating) => {
    let starsHtml = '';
    for(let i=1; i<=5; i++) {
        if(i <= rating) {
            starsHtml += '<i class="fa-solid fa-star text-yellow-400 text-sm"></i>';
        } else if (i - 0.5 <= rating) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke text-yellow-400 text-sm"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-yellow-400 text-sm"></i>';
        }
    }
    return starsHtml;
};
