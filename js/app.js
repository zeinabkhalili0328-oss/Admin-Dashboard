/* =========================================================
   ZK BIMEX - ADMIN DASHBOARD
   Demo Data + Sales Chart + Category Chart
========================================================= */

(() => {
    "use strict";

    // 1. DEMO DATA

    const orders = [
        { id: "#ZK-1058", customer: "Sophia Bennett", initials: "SB", product: "Luna Satin Dress", date: "Dec 29, 2026", amount: 189, status: "Delivered" },
        { id: "#ZK-1057", customer: "Olivia Carter", initials: "OC", product: "Classic Leather Bag", date: "Dec 28, 2026", amount: 245, status: "Processing" },
        { id: "#ZK-1056", customer: "Emma Wilson", initials: "EW", product: "Elegant Wool Coat", date: "Dec 28, 2026", amount: 320, status: "Shipped" },
        { id: "#ZK-1055", customer: "Isabella Moore", initials: "IM", product: "Minimal Gold Earrings", date: "Dec 27, 2026", amount: 79, status: "Delivered" },
        { id: "#ZK-1054", customer: "Ava Thompson", initials: "AT", product: "Premium Knit Sweater", date: "Dec 26, 2026", amount: 145, status: "Pending" },
        { id: "#ZK-1053", customer: "Mia Anderson", initials: "MA", product: "Luna Satin Dress", date: "Dec 25, 2026", amount: 189, status: "Cancelled" }
    ];

    const products = [
        { name: "Luna Satin Dress", category: "Dresses", sold: 186, price: 189, initials: "LS", color: "#ead8dc" },
        { name: "Classic Leather Bag", category: "Bags", sold: 142, price: 245, initials: "LB", color: "#e5d9c9" },
        { name: "Elegant Wool Coat", category: "Outerwear", sold: 118, price: 320, initials: "WC", color: "#d9d4df" },
        { name: "Minimal Gold Earrings", category: "Accessories", sold: 96, price: 79, initials: "GE", color: "#e9dfc5" }
    ];

    const reviews = [
        { name: "Charlotte Davis", initials: "CD", date: "Dec 29, 2026", rating: 5, product: "Luna Satin Dress", comment: "Beautiful quality and elegant design. I absolutely love it!" },
        { name: "Amelia Brown", initials: "AB", date: "Dec 28, 2026", rating: 5, product: "Classic Leather Bag", comment: "The bag looks even better in person. Excellent quality." },
        { name: "Grace Miller", initials: "GM", date: "Dec 27, 2026", rating: 4, product: "Elegant Wool Coat", comment: "Lovely coat and beautiful finishing. Very satisfied." }
    ];

    // 2. HELPER FUNCTIONS

    const $ = id => document.getElementById(id);

    const money = value =>
        "$" + Number(value).toLocaleString("en-US");

    const safe = value => String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[ch]);

    // 3. RECENT ORDERS

    function renderOrders(data = orders) {

        const target = $("ordersTable");

        if (!target) return;

        if (!data.length) {
            target.innerHTML =
                `<tr>
                    <td colspan="6" style="text-align:center;padding:25px">
                        No orders found.
                    </td>
                </tr>`;
            return;
        }

        target.innerHTML = data.map(order => {

            const statusColors = {
                Delivered: ["#e5f3eb", "#397653"],
                Processing: ["#eee9f8", "#765a9b"],
                Shipped: ["#e6eff9", "#426c9b"],
                Pending: ["#fff2dc", "#a77928"],
                Cancelled: ["#f8e6e6", "#ad5555"]
            };

            const colors = statusColors[order.status] || ["#eee", "#555"];

            return `
                <tr>
                    <td><strong>${safe(order.id)}</strong></td>

                    <td>
                        <div style="display:flex;align-items:center;gap:10px">
                            <span style="
                                width:34px;
                                height:34px;

Zeinab Khalili, [12/29/2026 6:23 PM]
border-radius:50%;
                                background:#eee5ec;
                                color:#805d79;
                                display:grid;
                                place-items:center;
                                font-size:11px;
                                font-weight:700;
                                flex-shrink:0">
                                ${safe(order.initials)}
                            </span>

                            <span>${safe(order.customer)}</span>
                        </div>
                    </td>

                    <td>${safe(order.product)}</td>

                    <td>${safe(order.date)}</td>

                    <td><strong>${money(order.amount)}</strong></td>

                    <td>
                        <span style="
                            display:inline-block;
                            padding:6px 11px;
                            border-radius:20px;
                            font-size:11px;
                            font-weight:600;
                            background:${colors[0]};
                            color:${colors[1]}">
                            ${safe(order.status)}
                        </span>
                    </td>
                </tr>`;

        }).join("");
    }

    // 4. BEST SELLING PRODUCTS

    function renderProducts() {

        const target = $("bestProducts");

        if (!target) return;

        target.innerHTML = products.map((p, i) =>

            `<div style="
                display:flex;
                align-items:center;
                gap:13px;
                padding:13px 0;
                border-bottom:${i === products.length - 1
                ? "none"
                : "1px solid rgba(120,100,120,.12)"}">

                <div style="
                    width:53px;
                    height:58px;
                    flex-shrink:0;
                    border-radius:9px;
                    background:${p.color};
                    color:#594653;
                    display:grid;
                    place-items:center;
                    font-family:Georgia,serif;
                    font-size:17px">
                    ${safe(p.initials)}
                </div>

                <div style="flex:1;min-width:0">

                    <strong style="display:block;font-size:13px">
                        ${safe(p.name)}
                    </strong>

                    <small style="display:block;margin-top:5px;opacity:.65">
                        ${safe(p.category)}
                    </small>

                    <small style="display:block;margin-top:4px;opacity:.7">
                        ${p.sold} items sold
                    </small>

                </div>

                <strong style="font-size:13px;white-space:nowrap">
                    ${money(p.price)}
                </strong>

            </div>`

        ).join("");
    }

    // 5. LATEST REVIEWS

    function renderReviews() {

        const target = $("reviewsContainer");

        if (!target) return;

        target.innerHTML = reviews.map((r, i) =>

            `<div style="
                padding:14px 0;
                border-bottom:${i === reviews.length - 1
                ? "none"
                : "1px solid rgba(120,100,120,.12)"}">

                <div style="display:flex;align-items:center;gap:10px">

                    <div style="
                        width:36px;
                        height:36px;
                        border-radius:50%;
                        background:#eee5ec;
                        color:#805d79;
                        display:grid;
                        place-items:center;
                        font-size:11px;
                        font-weight:700;
                        flex-shrink:0">
                        ${safe(r.initials)}
                    </div>

                    <div style="flex:1">

Zeinab Khalili, [12/29/2026 6:23 PM]
<strong style="font-size:13px">
                            ${safe(r.name)}
                        </strong>

                        <small style="
                            display:block;
                            opacity:.6;
                            margin-top:3px">
                            ${safe(r.date)}
                        </small>

                    </div>

                    <span style="
                        color:#d5a84e;
                        font-size:13px;
                        white-space:nowrap">
                        ${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}
                    </span>

                </div>

                <p style="
                    font-size:12px;
                    line-height:1.7;
                    margin:11px 0 5px">
                    ${safe(r.comment)}
                </p>

                <small style="opacity:.65">
                    Product: ${safe(r.product)}
                </small>

            </div>`

        ).join("");
    }

    // 6. SALES CHART DATA

    const salesData = {

        year: {
            labels: [
                "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug",
                "Sep", "Oct", "Nov", "Dec"
            ],
            values: [
                2800, 3400, 3100, 4200,
                3900, 4800, 4300, 5100,
                4600, 5800, 6200, 7294
            ]
        },

        month: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            values: [4200, 5100, 6300, 7294]
        },

        week: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            values: [850, 1200, 950, 1450, 1700, 2100, 1850]
        }

    };

    let salesChart = null;
    let categoryChart = null;

    // 7. CHART CONTAINER SIZES

    function setupChartSizes() {

        const sales = document.querySelector(".chart-wrap");
        const donut = document.querySelector(".donut-wrap");

        if (sales) {
            Object.assign(sales.style, {
                position: "relative",
                height: "280px",
                minHeight: "280px",
                width: "100%"
            });
        }

        if (donut) {
            Object.assign(donut.style, {
                position: "relative",
                height: "240px",
                minHeight: "240px",
                width: "100%"
            });
        }
    }

    // 8. SALES LINE CHART

    function renderSalesChart(period = "year") {

        const canvas = $("salesChart");

        if (!canvas) {
            console.error("#salesChart canvas not found.");
            return;
        }

        if (typeof window.Chart === "undefined") {
            console.error("Chart.js failed to load.");
            return;
        }

        if (salesChart) {
            salesChart.destroy();
        }

        const data = salesData[period] || salesData.year;

        const ctx = canvas.getContext("2d");

        const gradient = ctx.createLinearGradient(0, 0, 0, 280);

        gradient.addColorStop(0, "rgba(142,108,136,.28)");
        gradient.addColorStop(1, "rgba(142,108,136,.01)");

        salesChart = new window.Chart(ctx, {

            type: "line",

            data: {
                labels: data.labels,

                datasets: [{
                    label: "Revenue",
                    data: data.values,

                    borderColor: "#8e6c88",
                    backgroundColor: gradient,

                    borderWidth: 3,
                    fill: true,
                    tension: .4,

                    pointRadius: 4,
                    pointHoverRadius: 7,

                    pointBackgroundColor: "#fff",
                    pointBorderColor: "#8e6c88",
                    pointBorderWidth: 2
                }]
            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {
                        backgroundColor: "#302633",
                        padding: 12,
                        displayColors: false,

                        callbacks: {
                            label: context =>
                                `" Revenue: " + money(context.parsed.y)`
                        }
                    }
                },

                scales: {

                    x: {
                        grid: {
                            display: false
                        },

                        border: {
                            display: false
                        },

                        ticks: {
                            color: "#99909b"
                        }
                    },

                    y: {
                        beginAtZero: true,

                        grid: {
                            color: "rgba(140,120,140,.12)"
                        },

                        border: {
                            display: false,
                            dash: [4, 4]
                        },

                        ticks: {
                            color: "#99909b",

                            callback: value =>
                                "$" + Number(value).toLocaleString("en-US")
                        }
                    }
                }
            }
        });
    }

    // 9. CATEGORY DOUGHNUT CHART

    function renderCategoryChart() {

        const canvas = $("categoryChart");

        if (!canvas) {
            console.error("#categoryChart canvas not found.");
            return;
        }

        if (typeof window.Chart === "undefined") {
            console.error("Chart.js failed to load.");
            return;
        }

        if (categoryChart) {
            categoryChart.destroy();
        }

        categoryChart = new window.Chart(canvas.getContext("2d"), {

            type: "doughnut",

            data: {

                labels: [
                    "Clothing",
                    "Bags & Accessories",
                    "Shoes"
                ],

                datasets: [{
                    data: [48, 32, 20],

                    backgroundColor: [
                        "#8e6c88",
                        "#c89fa3",
                        "#e8d8d0"
                    ],

                    borderWidth: 0,
                    hoverOffset: 7
                }]
            },

            options: {

                responsive: true,
                maintainAspectRatio: false,
                cutout: "76%",

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {
                        backgroundColor: "#302633",
                        padding: 12,

                        callbacks: {
                            label: context =>
                                `${context.label}: ${context.parsed}%`
                        }
                    }
                }
            }
        });
    }

    // 10. DASHBOARD INTERACTIONS

    function setupInteractions() {

        // Sales period selector

        const period = $("salesPeriod");

        if (period) {
            period.addEventListener("change", () => {
                renderSalesChart(period.value);
            });
        }

        // Search orders

        const search = $("searchInput");

        if (search) {

            search.addEventListener("input", () => {

                const q = search.value.trim().toLowerCase();

                const filtered = orders.filter(o =>
                    [o.id, o.customer, o.product, o.status]
                        .some(v => v.toLowerCase().includes(q))
                );

                renderOrders(filtered);
            });
        }

        // Download CSV report

        const report = $("DownloadReportBtn");

        if (report) {

            report.addEventListener("click", () => {

                const rows = [
                    ["Order ID", "Customer", "Product", "Date", "Amount", "Status"],

                    ...orders.map(o => [
                        o.id,
                        o.customer,
                        o.product,
                        o.date,
                        o.amount,
                        o.status
                    ])
                ];

                const csv = rows.map(row =>
                    row.map(v =>
                        `${String(v).replace(/"/g, '""')}`
                    ).join(",")
                ).join("\n");

                const blob = new Blob(
                    ["\uFEFF" + csv],
                    { type: "text/csv;charset=utf-8;" }
                );

                const url = URL.createObjectURL(blob);

                const a = document.createElement("a");

                a.href = url;
                a.download = "zk-bimex-orders-report.csv";

                document.body.appendChild(a);

                a.click();
                a.remove();

                URL.revokeObjectURL(url);
            });
        }

        // Mobile sidebar

        const menu = $("manuToggle");
        const sidebar = $("sidebar");
        const overlay = $("sidebarOverlay");

        if (menu && sidebar && overlay) {

            const close = () => {
                sidebar.classList.remove("active");
                overlay.classList.remove("active");
            };

            menu.addEventListener("click", () => {
                sidebar.classList.toggle("active");
                overlay.classList.toggle("active");
            });

            overlay.addEventListener("click", close);
        }

        // Dark mode

        const theme = $("themeToggle");

        if (theme) {

            theme.addEventListener("click", () => {

                document.body.classList.toggle("dark-mode");

                const icon = theme.querySelector("i");

                if (icon) {
                    icon.classList.toggle("fa-moon");
                    icon.classList.toggle("fa-sun");
                }
            });
        }

        // Current date

        const date = $("currentDate");

        if (date) {

            date.textContent = new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            });
        }
    }

    // 11. INITIALIZE DASHBOARD

    function initializeDashboard() {

        renderOrders();
        renderProducts();
        renderReviews();

        setupChartSizes();

        renderSalesChart("year");
        renderCategoryChart();

        setupInteractions();

        console.log("ZK BIMEX dashboard initialized.");
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeDashboard
        );

    } else {

        initializeDashboard();

    }

})();