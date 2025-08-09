import Chart from 'chart.js/auto';

document.addEventListener('DOMContentLoaded', () => {
    const appShell = document.getElementById('app-shell');
    if (appShell) {
        const sidebarHTML = `
        <aside class="bg-on-surface w-64 p-4 flex-col justify-between hidden md:flex">
            <div>
                <div class="flex items-center gap-2 mb-10">
                    <img src="/images/logo.svg" alt="KasirPRO Logo" class="w-10 h-10">
                    <h1 class="text-2xl font-bold text-white">KasirPRO</h1>
                </div>
                <nav>
                    <a href="/dashboard.html" class="sidebar-link" data-page="dashboard">Dashboard</a>
                    <a href="/pos.html" class="sidebar-link" data-page="pos">POS Kasir</a>
                    <a href="/master.html" class="sidebar-link" data-page="master">Manajemen Master</a>
                    <a href="/stok.html" class="sidebar-link" data-page="stok">Manajemen Stok</a>
                    <a href="/laporan.html" class="sidebar-link" data-page="laporan">Laporan</a>
                </nav>
            </div>
            <a href="/index.html" class="sidebar-link">Logout</a>
        </aside>`;
        appShell.insertAdjacentHTML('afterbegin', sidebarHTML);
    }

    // Activate current page link
    const currentPage = window.location.pathname.split('/').pop().split('.')[0];
    const activeLink = document.querySelector(`.sidebar-link[data-page='${currentPage}']`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Chart.js for Dashboard
    const salesChartCanvas = document.getElementById('salesChart');
    if (salesChartCanvas) {
        new Chart(salesChartCanvas, {
            type: 'line',
            data: {
                labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
                datasets: [{
                    label: 'Penjualan',
                    data: [850000, 1100000, 950000, 1300000, 1250000, 1550000, 1400000],
                    borderColor: '#2563EB',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Modal logic for Master page
    const addProductBtn = document.getElementById('add-product-btn');
    const productModal = document.getElementById('product-modal');
    const cancelBtn = document.getElementById('cancel-btn');

    if(addProductBtn && productModal && cancelBtn) {
        addProductBtn.addEventListener('click', () => productModal.classList.remove('hidden'));
        cancelBtn.addEventListener('click', () => productModal.classList.add('hidden'));
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                productModal.classList.add('hidden');
            }
        });
    }
});