/**
 * Chart initialization logic for CareTrack Dashboard and Reporting
 */

function initAdmissionsChart() {
    const canvas = document.getElementById('admissionsChart');
    if (canvas && typeof Chart !== 'undefined') {
        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    data: [12, 19, 13, 15, 22, 30, 25, 35, 28, 42, 33, 47],
                    backgroundColor: '#1a4a6b',
                    borderRadius: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { display: false },
                    x: { grid: { display: false }, ticks: { font: { size: 10 } } }
                }
            }
        });
    }
}

function initReportingCharts() {
    const allergyCanvas = document.getElementById('allergyChart');
    if (allergyCanvas && typeof Chart !== 'undefined') {
        const allergyCtx = allergyCanvas.getContext('2d');
        new Chart(allergyCtx, {
            type: 'doughnut',
            data: {
                labels: ['Environmental', 'Food', 'Drug', 'Contact', 'Insect'],
                datasets: [{
                    data: [41, 28, 12, 8, 5],
                    backgroundColor: ['#1a4a6b', '#2d7a9e', '#3da069', '#c0792b', '#7a4a9e'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } } }
            }
        });
    }

    const protocolCanvas = document.getElementById('protocolChart');
    if (protocolCanvas && typeof Chart !== 'undefined') {
        const protocolCtx = protocolCanvas.getContext('2d');
        new Chart(protocolCtx, {
            type: 'bar',
            indexAxis: 'y',
            data: {
                labels: ['Immunotherapy', 'Sublingual', 'Biologic', 'Avoidance'],
                datasets: [{
                    data: [72, 58, 43, 90],
                    backgroundColor: '#1a4a6b',
                    borderRadius: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { max: 100, ticks: { callback: v => v + '%' } },
                    y: { grid: { display: false } }
                }
            }
        });
    }
}

// Re-initialize charts after HTMX swaps
document.addEventListener('htmx:afterSwap', function(evt) {
    if (evt.detail.target.id === 'main-content') {
        initAdmissionsChart();
        initReportingCharts();
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', function() {
    initAdmissionsChart();
    initReportingCharts();
});
