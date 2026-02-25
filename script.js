// Wait for the HTML document to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. LANDING PAGE LOGIC (index.html)
    // ==========================================
    const trialButton = document.getElementById('trial-btn');
    if (trialButton) {
        trialButton.addEventListener('click', () => {
            console.log("User navigated to the secure registration portal.");
        });
    }

    // ==========================================
    // 2. LOGIN PAGE LOGIC (login.html)
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageEl = document.getElementById('message');

            messageEl.style.color = "var(--primary-accent)";
            messageEl.textContent = "Authenticating...";

            try {
                const response = await fetch('http://localhost:3000/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    messageEl.style.color = "#4ade80"; 
                    messageEl.textContent = "Login successful! Redirecting to portal...";
                    
                    // Save the email for the dashboard
                    localStorage.setItem('userEmail', email);
                    
                    setTimeout(() => {
                        window.location.href = "dashboard.html"; 
                    }, 1500);
                } else {
                    messageEl.style.color = "#f87171"; 
                    messageEl.textContent = data.message || "Invalid credentials.";
                }
            } catch (error) {
                messageEl.style.color = "#f87171";
                messageEl.textContent = "Server error. Is your backend running?";
            }
        });
    }

    // ==========================================
    // 3. REGISTRATION PAGE LOGIC (register.html)
    // ==========================================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const messageEl = document.getElementById('reg-message');

            messageEl.style.color = "var(--primary-accent)";
            messageEl.textContent = "Creating account...";

            try {
                const response = await fetch('http://localhost:3000/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    messageEl.style.color = "#4ade80"; 
                    messageEl.textContent = "Account created successfully! Redirecting to login...";
                    
                    setTimeout(() => {
                        window.location.href = "login.html";
                    }, 1500);
                } else {
                    messageEl.style.color = "#f87171"; 
                    messageEl.textContent = data.message || "Registration failed.";
                }
            } catch (error) {
                messageEl.style.color = "#f87171";
                messageEl.textContent = "Server error. Is your backend running?";
            }
        });
    }

    // ==========================================
    // 4. DASHBOARD AUTH LOGIC (dashboard.html)
    // ==========================================
    const userDisplay = document.getElementById('userDisplay');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userDisplay) {
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            const username = savedEmail.split('@')[0];
            userDisplay.textContent = username;
        } else {
            window.location.href = "login.html";
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('userEmail');
            window.location.href = "login.html";
        });
    }

    // ==========================================
    // 5. DASHBOARD TABS & CHART ANIMATIONS
    // ==========================================
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    if (navTabs.length > 0) {
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Hide all tabs
                navTabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.style.display = 'none');
                
                // Show the clicked tab
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-target');
                document.getElementById(targetId).style.display = 'block';
            });
        });
    }

    // Render the beautiful line chart!
    const ctx = document.getElementById('trafficChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Terabytes Processed',
                    data: [12, 19, 15, 25, 22, 30, 28],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderWidth: 3,
                    tension: 0.4, // Makes the line curvy
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: '#1e293b' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }

}); // The final bracket to close the entire file!