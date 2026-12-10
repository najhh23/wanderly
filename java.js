const DEMO_ADMIN = {
    name: "Wanderly Admin",
    email: "admin@wanderly.com",
    password: "wanderly123"
};

function getUsers() {
    return JSON.parse(localStorage.getItem("wanderlyUsers") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("wanderlyUsers", JSON.stringify(users));
}

function currentUser() {
    return JSON.parse(sessionStorage.getItem("wanderlyCurrentUser") || "null");
}

function requireLogin() {
    if (!currentUser()) {
        window.location.href = "login.html";
    }
}

function logout() {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        sessionStorage.removeItem("currentUser");
        window.location.href = "login.html";
    }
}

function showAlert(message, type = "danger") {
    const target = document.getElementById("formAlert");

    if (target) {
        target.innerHTML = `
            <div class="alert alert-${type}" role="alert">
                ${message}
            </div>
        `;
    }
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {
        showAlert("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showAlert("Passwords do not match.");
        return;
    }

    const users = getUsers();

    if (
        email === DEMO_ADMIN.email ||
        users.some(user => user.email.toLowerCase() === email)
    ) {
        showAlert("This email is already registered.");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    saveUsers(users);

    showAlert(
        "Account created successfully! You can now login.",
        "success"
    );

    event.target.reset();
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = getUsers();

    let user = null;

    if (
        email === DEMO_ADMIN.email &&
        password === DEMO_ADMIN.password
    ) {
        user = DEMO_ADMIN;
    } else {
        user = users.find(
            u => u.email.toLowerCase() === email &&
                 u.password === password
        );
    }

    if (!user) {
        showAlert("Invalid email or password. Please try again.");
        return;
    }

    sessionStorage.setItem(
        "wanderlyCurrentUser",
        JSON.stringify({
            name: user.name,
            email: user.email
        })
    );

    window.location.href = "dashboard.html";
}

function renderShell(activePage, title) {
    const user = currentUser() || {
        name: "Admin",
        email: "admin@wanderly.com"
    };

    const navigation = [
        {
            href: "dashboard.html",
            icon: "▦",
            label: "Dashboard",
            key: "dashboard"
        },
        {
            href: "package.html",
            icon: "✈",
            label: "Tour Packages",
            key: "package"
        },
        {
            href: "booking.html",
            icon: "▤",
            label: "Bookings",
            key: "booking"
        },
        {
            href: "customer.html",
            icon: "♙",
            label: "Customers",
            key: "customer"
        },
        {
            href: "profiles.html",
            icon: "⚙",
            label: "Profile",
            key: "profiles"
        }
    ];

    const root = document.getElementById("app");

    root.innerHTML = `
        <div class="app-shell">
            <aside class="sidebar">
                <a class="brand" href="dashboard.html">
                    <span class="brand-mark">W</span>
                    <span class="brand-name">wanderly</span>
                </a>

                <div class="nav-caption">WORKSPACE</div>

                ${navigation.map(item => `
                    <a class="side-link ${activePage === item.key ? "active" : ""}"
                       href="${item.href}">
                        <span class="nav-icon">${item.icon}</span>
                        <span class="link-text">${item.label}</span>
                    </a>
                `).join("")}

                <a class="side-link logout-link"
                   href="#"
                   onclick="logout(); return false;">
                    <span class="nav-icon">↪</span>
                    <span class="link-text">Log out</span>
                </a>
            </aside>

            <main class="main-area">
                <header class="topbar">
                    <div>
                        <span class="muted small">WANDERLY ADMIN /</span>
                        <strong>${title}</strong>
                    </div>

                    <div class="d-flex align-items-center gap-2">
                        <div class="avatar">
                            ${user.name.charAt(0).toUpperCase()}
                        </div>

                        <div class="d-none d-sm-block">
                            <div class="fw-bold">${user.name}</div>
                            <div class="muted small">Administrator</div>
                        </div>
                    </div>
                </header>

                <div class="page-content" id="pageContent"></div>

                <footer class="content-footer">
                    © ${new Date().getFullYear()}
                    Wanderly Travel Agency.
                    Explore more, worry less.
                </footer>
            </main>
        </div>
    `;
}

const defaultPackages = [
    {
        id: 1,
        name: "Bali Island Escape",
        destination: "Bali, Indonesia",
        duration: "4D 3N",
        price: 1590,
        slots: 12,
        status: "Active"
    },
    {
        id: 2,
        name: "Seoul City Discovery",
        destination: "Seoul, South Korea",
        duration: "5D 4N",
        price: 2390,
        slots: 8,
        status: "Active"
    },
    {
        id: 3,
        name: "Langkawi Getaway",
        destination: "Kedah, Malaysia",
        duration: "3D 2N",
        price: 790,
        slots: 20,
        status: "Active"
    },
    {
        id: 4,
        name: "Tokyo Sakura Trail",
        destination: "Tokyo, Japan",
        duration: "6D 5N",
        price: 3290,
        slots: 0,
        status: "Inactive"
    }
];

const defaultBookings = [
    {
        id: "WB-1001",
        customer: "Aina Sofea",
        package: "Bali Island Escape",
        date: "2026-12-18",
        guests: 2,
        amount: 3180,
        status: "Confirmed"
    },
    {
        id: "WB-1002",
        customer: "Daniel Lee",
        package: "Seoul City Discovery",
        date: "2026-12-22",
        guests: 1,
        amount: 2390,
        status: "Pending"
    },
    {
        id: "WB-1003",
        customer: "Nur Iman",
        package: "Langkawi Getaway",
        date: "2027-01-05",
        guests: 4,
        amount: 3160,
        status: "Confirmed"
    },
    {
        id: "WB-1004",
        customer: "Jason Tan",
        package: "Tokyo Sakura Trail",
        date: "2027-01-12",
        guests: 2,
        amount: 6580,
        status: "Cancelled"
    }
];

const defaultCustomers = [
    {
        id: 1,
        name: "Aina Sofea",
        email: "aina@email.com",
        phone: "+60 12-345 6789",
        bookings: 3,
        joined: "12 Aug 2026"
    },
    {
        id: 2,
        name: "Daniel Lee",
        email: "daniel@email.com",
        phone: "+60 13-222 0198",
        bookings: 1,
        joined: "25 Sep 2026"
    },
    {
        id: 3,
        name: "Nur Iman",
        email: "iman@email.com",
        phone: "+60 11-8400 1190",
        bookings: 2,
        joined: "03 Oct 2026"
    },
    {
        id: 4,
        name: "Jason Tan",
        email: "jason@email.com",
        phone: "+60 16-778 2210",
        bookings: 1,
        joined: "19 Oct 2026"
    }
];

function seedData(key, defaultData) {
    if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify(defaultData));
    }

    return JSON.parse(localStorage.getItem(key));
}

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-MY", {
        style: "currency",
        currency: "MYR",
        maximumFractionDigits: 0
    }).format(amount);
}

function statusBadge(status) {
    const className = status.toLowerCase();

    return `
        <span class="status status-${className}">
            ${status}
        </span>
    `;
}

function filterTable(inputId, tbodyId) {
    const input = document.getElementById(inputId);

    if (!input) return;

    const search = input.value.toLowerCase();
    const rows = document.querySelectorAll(`#${tbodyId} tr`);

    rows.forEach(row => {
        row.style.display = row.innerText
            .toLowerCase()
            .includes(search) ? "" : "none";
    });
}

function initDashboard() {
    const packages = seedData("wanderlyPackages", defaultPackages);
    const bookings = seedData("wanderlyBookings", defaultBookings);
    const customers = seedData("wanderlyCustomers", defaultCustomers);

    const confirmedSales = bookings
        .filter(b => b.status === "Confirmed")
        .reduce((total, b) => total + b.amount, 0);

    document.getElementById("pageContent").innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Dashboard Overview</h1>
                <p class="muted mb-0">
                    Here's what's happening with your travel business today.
                </p>
            </div>

            <span class="badge text-bg-light p-2">
                ● Live Demo Data
            </span>
        </div>

        <div class="row g-3 mb-4">
            <div class="col-6 col-xl-3">
                <div class="stat-card">
                    <div class="d-flex justify-content-between">
                        <span class="stat-label">Total Bookings</span>
                        <span class="stat-icon">▤</span>
                    </div>
                    <div class="stat-value">${bookings.length}</div>
                    <div class="stat-note">Across all packages</div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div class="stat-card">
                    <div class="d-flex justify-content-between">
                        <span class="stat-label">Tour Packages</span>
                        <span class="stat-icon">✈</span>
                    </div>
                    <div class="stat-value">${packages.length}</div>
                    <div class="stat-note">Available in catalogue</div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div class="stat-card">
                    <div class="d-flex justify-content-between">
                        <span class="stat-label">Customers</span>
                        <span class="stat-icon">♙</span>
                    </div>
                    <div class="stat-value">${customers.length}</div>
                    <div class="stat-note">Registered customers</div>
                </div>
            </div>

            <div class="col-6 col-xl-3">
                <div class="stat-card">
                    <div class="d-flex justify-content-between">
                        <span class="stat-label">Confirmed Sales</span>
                        <span class="stat-icon">↗</span>
                    </div>
                    <div class="stat-value">${formatCurrency(confirmedSales)}</div>
                    <div class="stat-note">Confirmed bookings only</div>
                </div>
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-7">
                <div class="card-panel h-100">
                    <h2 class="section-title mb-3">Booking Activity</h2>
                    <canvas id="bookingChart" height="125"></canvas>
                </div>
            </div>

            <div class="col-lg-5">
                <div class="card-panel h-100">
                    <h2 class="section-title mb-3">Booking Status</h2>
                    <div style="max-width:260px;margin:auto">
                        <canvas id="statusChart" height="210"></canvas>
                    </div>
                </div>
            </div>

            <div class="col-12">
                <div class="card-panel">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h2 class="section-title">Recent Bookings</h2>
                        <a href="booking.html" class="btn btn-light-blue btn-sm">
                            View All
                        </a>
                    </div>

                    <div class="table-wrap">
                        <table class="table mb-0">
                            <thead>
                                <tr>
                                    <th>Booking ID</th>
                                    <th>Customer</th>
                                    <th>Package</th>
                                    <th>Travel Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                ${bookings.slice(0, 4).map(b => `
                                    <tr>
                                        <td class="fw-bold">${b.id}</td>
                                        <td>${b.customer}</td>
                                        <td>${b.package}</td>
                                        <td>${b.date}</td>
                                        <td>${statusBadge(b.status)}</td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    if (window.Chart) {
        new Chart(document.getElementById("bookingChart"), {
            type: "bar",
            data: {
                labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                datasets: [{
                    label: "Bookings",
                    data: [8, 12, 10, 16, 14, 19],
                    backgroundColor: "#6da5f7",
                    borderRadius: 7
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        const statusCounts = [
            bookings.filter(b => b.status === "Confirmed").length,
            bookings.filter(b => b.status === "Pending").length,
            bookings.filter(b => b.status === "Cancelled").length
        ];

        new Chart(document.getElementById("statusChart"), {
            type: "doughnut",
            data: {
                labels: ["Confirmed", "Pending", "Cancelled"],
                datasets: [{
                    data: statusCounts,
                    backgroundColor: [
                        "#3dbb83",
                        "#f4bd55",
                        "#f17d7d"
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                cutout: "68%",
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });
    }
}

function initPackages() {
    const data = seedData("wanderlyPackages", defaultPackages);

    document.getElementById("pageContent").innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Tour Packages</h1>
                <p class="muted mb-0">
                    Manage destinations, prices and package availability.
                </p>
            </div>

            <button class="btn btn-primary" onclick="openPackageModal()">
                + Add Package
            </button>
        </div>

        <div class="card-panel">
            <div class="d-flex justify-content-between align-items-center gap-2 flex-wrap mb-3">
                <h2 class="section-title">
                    Package Catalogue (${data.length})
                </h2>

                <input
                    id="packageSearch"
                    class="form-control search-box"
                    placeholder="Search packages..."
                    oninput="filterTable('packageSearch','packageRows')"
                >
            </div>

            <div class="table-wrap">
                <table class="table mb-0">
                    <thead>
                        <tr>
                            <th>Package</th>
                            <th>Destination</th>
                            <th>Duration</th>
                            <th>Price</th>
                            <th>Slots</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody id="packageRows">
                        ${data.map(p => `
                            <tr>
                                <td class="fw-bold">${p.name}</td>
                                <td>${p.destination}</td>
                                <td>${p.duration}</td>
                                <td>${formatCurrency(p.price)}</td>
                                <td>${p.slots}</td>
                                <td>${statusBadge(p.status)}</td>
                                <td>
                                    <button
                                        class="action-btn"
                                        onclick="deletePackage(${p.id})"
                                        title="Delete package"
                                    >
                                        ✕
                                    </button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="modal fade" id="packageModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content border-0 rounded-4">
                    <form onsubmit="savePackage(event)">
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">
                                Add Tour Package
                            </h5>

                            <button
                                type="button"
                                class="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div class="modal-body">
                            <label class="form-label">Package Name</label>
                            <input
                                id="pName"
                                class="form-control mb-3"
                                required
                            >

                            <label class="form-label">Destination</label>
                            <input
                                id="pDestination"
                                class="form-control mb-3"
                                required
                            >

                            <div class="row">
                                <div class="col-6">
                                    <label class="form-label">Duration</label>
                                    <input
                                        id="pDuration"
                                        class="form-control mb-3"
                                        placeholder="3D 2N"
                                        required
                                    >
                                </div>

                                <div class="col-6">
                                    <label class="form-label">Price (RM)</label>
                                    <input
                                        id="pPrice"
                                        type="number"
                                        min="1"
                                        class="form-control mb-3"
                                        required
                                    >
                                </div>
                            </div>

                            <label class="form-label">Available Slots</label>
                            <input
                                id="pSlots"
                                type="number"
                                min="0"
                                class="form-control"
                                value="10"
                                required
                            >
                        </div>

                        <div class="modal-footer">
                            <button
                                type="button"
                                class="btn btn-light"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>

                            <button class="btn btn-primary">
                                Save Package
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function openPackageModal() {
    new bootstrap.Modal(
        document.getElementById("packageModal")
    ).show();
}

function savePackage(event) {
    event.preventDefault();

    const data = seedData("wanderlyPackages", defaultPackages);
    const name = document.getElementById("pName").value.trim();
    const destination = document.getElementById("pDestination").value.trim();
    const duration = document.getElementById("pDuration").value.trim();
    const price = Number(document.getElementById("pPrice").value);
    const slots = Number(document.getElementById("pSlots").value);

    data.push({
        id: Date.now(),
        name: name,
        destination: destination,
        duration: duration,
        price: price,
        slots: slots,
        status: slots > 0 ? "Active" : "Inactive"
    });

    localStorage.setItem(
        "wanderlyPackages",
        JSON.stringify(data)
    );

    bootstrap.Modal.getInstance(
        document.getElementById("packageModal")
    ).hide();

    initPackages();
}

function deletePackage(id) {
    if (!confirm("Are you sure you want to delete this package?")) {
        return;
    }

    const data = seedData(
        "wanderlyPackages",
        defaultPackages
    ).filter(p => p.id !== id);

    localStorage.setItem(
        "wanderlyPackages",
        JSON.stringify(data)
    );

    initPackages();
}

function initBookings() {
    const data = seedData("wanderlyBookings", defaultBookings);

    document.getElementById("pageContent").innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Bookings</h1>
                <p class="muted mb-0">
                    Review and update customer travel reservations.
                </p>
            </div>

            <span class="badge text-bg-light p-2">
                ${data.length} Records
            </span>
        </div>

        <div class="card-panel">
            <div class="d-flex justify-content-between gap-2 flex-wrap mb-3">
                <h2 class="section-title">All Bookings</h2>

                <input
                    id="bookingSearch"
                    class="form-control search-box"
                    placeholder="Search bookings..."
                    oninput="filterTable('bookingSearch','bookingRows')"
                >
            </div>

            <div class="table-wrap">
                <table class="table mb-0">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Customer</th>
                            <th>Package</th>
                            <th>Travel Date</th>
                            <th>Guests</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Update</th>
                        </tr>
                    </thead>

                    <tbody id="bookingRows">
                        ${data.map(b => `
                            <tr>
                                <td class="fw-bold">${b.id}</td>
                                <td>${b.customer}</td>
                                <td>${b.package}</td>
                                <td>${b.date}</td>
                                <td>${b.guests}</td>
                                <td>${formatCurrency(b.amount)}</td>
                                <td>${statusBadge(b.status)}</td>
                                <td>
                                    <select
                                        class="form-select form-select-sm"
                                        style="min-width:120px"
                                        onchange="updateBooking('${b.id}', this.value)"
                                    >
                                        <option
                                            value="Pending"
                                            ${b.status === "Pending" ? "selected" : ""}
                                        >
                                            Pending
                                        </option>

                                        <option
                                            value="Confirmed"
                                            ${b.status === "Confirmed" ? "selected" : ""}
                                        >
                                            Confirmed
                                        </option>

                                        <option
                                            value="Cancelled"
                                            ${b.status === "Cancelled" ? "selected" : ""}
                                        >
                                            Cancelled
                                        </option>
                                    </select>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function updateBooking(id, status) {
    const data = seedData("wanderlyBookings", defaultBookings);
    const booking = data.find(b => b.id === id);

    if (booking) {
        booking.status = status;
    }

    localStorage.setItem(
        "wanderlyBookings",
        JSON.stringify(data)
    );

    initBookings();
}

function initCustomers() {
    const data = seedData("wanderlyCustomers", defaultCustomers);

    document.getElementById("pageContent").innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Customers</h1>
                <p class="muted mb-0">
                    View customer details and their booking history.
                </p>
            </div>

            <span class="badge text-bg-light p-2">
                ${data.length} Customers
            </span>
        </div>

        <div class="card-panel">
            <div class="d-flex justify-content-between gap-2 flex-wrap mb-3">
                <h2 class="section-title">Customer Directory</h2>

                <input
                    id="customerSearch"
                    class="form-control search-box"
                    placeholder="Search customers..."
                    oninput="filterTable('customerSearch','customerRows')"
                >
            </div>

            <div class="table-wrap">
                <table class="table mb-0">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Total Bookings</th>
                            <th>Joined</th>
                        </tr>
                    </thead>

                    <tbody id="customerRows">
                        ${data.map(c => `
                            <tr>
                                <td>
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="avatar">
                                            ${c.name.charAt(0)}
                                        </div>

                                        <span class="fw-bold">
                                            ${c.name}
                                        </span>
                                    </div>
                                </td>
                                <td>${c.email}</td>
                                <td>${c.phone}</td>
                                <td>${c.bookings}</td>
                                <td>${c.joined}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function initProfile() {
    const user = currentUser() || {
        name: "Wanderly Admin",
        email: "admin@wanderly.com"
    };

    document.getElementById("pageContent").innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Admin Profile</h1>
                <p class="muted mb-0">
                    Manage your account information.
                </p>
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-4">
                <div class="card-panel">
                    <div class="profile-cover"></div>

                    <div class="profile-avatar">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>

                    <h2 class="section-title mt-3">
                        ${user.name}
                    </h2>

                    <p class="muted mb-3">
                        ${user.email}
                    </p>

                    <span class="badge text-bg-primary">
                        Administrator
                    </span>
                </div>
            </div>

            <div class="col-lg-8">
                <div class="card-panel">
                    <h2 class="section-title mb-4">
                        Personal Information
                    </h2>

                    <form onsubmit="updateProfile(event)">
                        <label class="form-label">Full Name</label>

                        <input
                            id="profileName"
                            class="form-control mb-3"
                            value="${user.name}"
                            required
                        >

                        <label class="form-label">Email Address</label>

                        <input
                            id="profileEmail"
                            type="email"
                            class="form-control mb-3"
                            value="${user.email}"
                            required
                        >

                        <label class="form-label">Role</label>

                        <input
                            class="form-control mb-4"
                            value="Administrator"
                            disabled
                        >

                        <button class="btn btn-primary">
                            Save Changes
                        </button>

                        <span
                            id="profileMessage"
                            class="ms-3 text-success small"
                        ></span>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function updateProfile(event) {
    event.preventDefault();

    const user = currentUser();
    const newName = document.getElementById("profileName").value.trim();
    const newEmail = document.getElementById("profileEmail").value.trim().toLowerCase();

    if (newEmail === DEMO_ADMIN.email && user.email !== DEMO_ADMIN.email) {
        alert("This email is already in use.");
        return;
    }

    const users = getUsers();

    const duplicate = users.some(u =>
        u.email.toLowerCase() === newEmail &&
        u.email.toLowerCase() !== user.email.toLowerCase()
    );

    if (duplicate) {
        alert("This email is already registered.");
        return;
    }

    const registeredUser = users.find(
        u => u.email.toLowerCase() === user.email.toLowerCase()
    );

    if (registeredUser) {
        registeredUser.name = newName;
        registeredUser.email = newEmail;
        saveUsers(users);
    }

    user.name = newName;
    user.email = newEmail;

    sessionStorage.setItem(
        "wanderlyCurrentUser",
        JSON.stringify(user)
    );

    initProfile();
}

document.addEventListener("DOMContentLoaded", function() {
    const page = document.body.dataset.page;

    const adminPages = [
        "dashboard",
        "package",
        "booking",
        "customer",
        "profiles"
    ];

    if (adminPages.includes(page)) {
        if (!currentUser()) {
            window.location.href = "login.html";
            return;
        }

        const titles = {
            dashboard: "Dashboard",
            package: "Tour Packages",
            booking: "Bookings",
            customer: "Customers",
            profiles: "Profile"
        };

        renderShell(page, titles[page]);

        const pages = {
            dashboard: initDashboard,
            package: initPackages,
            booking: initBookings,
            customer: initCustomers,
            profiles: initProfile
        };

        if (pages[page]) {
            pages[page]();
        }
    }
});