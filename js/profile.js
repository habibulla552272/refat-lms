// Profile page utilities

function loadProfileData(student) {
    if (!student) return;
    
    const fields = {
        'profile-name': student.name,
        'profile-email': student.email,
        'input-name': student.name,
        'input-email': student.email,
    };
    
    for (const [id, value] of Object.entries(fields)) {
        const el = document.getElementById(id);
        if (el) {
            if (el.tagName === 'INPUT') {
                el.value = value;
            } else {
                el.textContent = value;
            }
        }
    }
    
    const joinedEl = document.getElementById('profile-joined');
    if (joinedEl) {
        joinedEl.textContent = new Date(student.joined).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }
    
    // Set avatars
    ['main-avatar', 'header-avatar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.src = student.image;
    });
}
