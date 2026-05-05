/**
 * Shared JavaScript for CareTrack PMS
 */

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

function openPatient(id) {
    if (typeof htmx !== 'undefined') {
        htmx.ajax('GET', `/patients/detail/${id}/`, {target:'#patient-panel-container'});
    } else {
        console.error('HTMX not loaded');
    }
}

function closePanel() {
    const modal = document.getElementById('patient-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
    setTimeout(() => {
        const container = document.getElementById('patient-panel-container');
        if (container) {
            container.innerHTML = '';
        }
    }, 300);
}

function switchTab(el, tabName) {
    // Handle tab switching in modals
    const modal = el.closest('.modal-panel') || document;
    modal.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
    modal.querySelectorAll('.modal-tab-content').forEach(c => c.classList.remove('active'));
    
    el.classList.add('active');
    const targetContent = document.getElementById('tab-' + tabName);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Global keyboard listeners
document.addEventListener('keydown', function(evt) {
    if (evt.key === 'Escape') {
        closePanel();
        // Also close sidebar on mobile
        document.querySelector('.sidebar').classList.remove('active');
    }
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', function(evt) {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.querySelector('.mobile-nav-toggle');
    if (sidebar && sidebar.classList.contains('active') && 
        !sidebar.contains(evt.target) && !toggle.contains(evt.target)) {
        sidebar.classList.remove('active');
    }
});

// HTMX specific event listeners
document.body.addEventListener('htmx:beforeRequest', function(evt) {
    const mainContent = document.getElementById('main-content');
    if (mainContent && evt.detail.target.id === 'main-content') {
        mainContent.classList.remove('fade-in');
        mainContent.style.opacity = '0.6';
        mainContent.style.transition = 'opacity-transition 0.2s';
        
        // Show progress bar
        document.body.classList.add('htmx-requesting');
    }
});

document.body.addEventListener('htmx:afterRequest', function(evt) {
    const mainContent = document.getElementById('main-content');
    if (mainContent && evt.detail.target.id === 'main-content') {
        mainContent.style.opacity = '1';
        
        // Hide progress bar
        document.body.classList.remove('htmx-requesting');
    }
});

document.addEventListener('htmx:afterSwap', function(evt) {
    if (evt.detail.target.id === 'main-content') {
        // Add fade-in class for smooth transition
        evt.detail.target.classList.add('fade-in');
        
        // Update active nav state
        const currentPath = window.location.pathname;
        const currentSearch = window.location.search;
        const fullUrl = currentPath + currentSearch;

        document.querySelectorAll('.nav-item').forEach(nav => {
            const navPath = nav.getAttribute('href');
            if (navPath) {
                const isExact = currentPath === navPath;
                const isPartial = fullUrl.includes(navPath) && navPath !== '/';
                
                if (isExact || isPartial) {
                    nav.classList.add('active');
                } else {
                    nav.classList.remove('active');
                }
            }
        });

        // Scroll to top
        window.scrollTo(0, 0);
    }
});

// Auto-dismiss toasts
document.addEventListener('DOMContentLoaded', function() {
    const toasts = document.querySelectorAll('.toast');
    toasts.forEach(toast => {
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    });
});

function resolveAlert(btn) {
    const alert = btn.closest('.d-flex');
    if (alert) {
        alert.style.transition = 'all 0.3s ease';
        alert.style.opacity = '0';
        alert.style.transform = 'translateX(20px)';
        setTimeout(() => {
            alert.remove();
            // Update counter
            const badge = document.querySelector('.card-header .badge-amber');
            if (badge) {
                const count = document.querySelectorAll('.card-body .d-flex.align-items-center.gap-3').length;
                badge.textContent = count + ' pending';
            }
        }, 300);
    }
}
