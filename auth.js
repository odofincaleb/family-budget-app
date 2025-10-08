// Authentication System for Family Budget App
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.init();
    }

    init() {
        // Check if user is already logged in
        this.checkExistingSession();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Tab switching
        window.showLogin = () => this.showForm('login');
        window.showRegister = () => this.showForm('register');
        window.showForgotPassword = () => this.showForm('forgotPassword');
        
        // Form submissions
        window.handleLogin = (e) => this.handleLogin(e);
        window.handleRegister = (e) => this.handleRegister(e);
        window.handleForgotPassword = (e) => this.handleForgotPassword(e);
        
        // Password strength checking
        window.checkPasswordStrength = (password) => this.checkPasswordStrength(password);
    }

    showForm(formType) {
        // Hide all forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        
        // Remove active tab
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show selected form
        const formMap = {
            'login': 'loginForm',
            'register': 'registerForm',
            'forgotPassword': 'forgotPasswordForm'
        };
        
        const formId = formMap[formType];
        if (formId) {
            document.getElementById(formId).classList.add('active');
        }
        
        // Update tabs
        if (formType === 'login' || formType === 'register') {
            const tabIndex = formType === 'login' ? 0 : 1;
            document.querySelectorAll('.auth-tab')[tabIndex].classList.add('active');
        }
        
        // Clear any error messages
        this.clearErrors();
    }

    async handleLogin(event) {
        event.preventDefault();
        this.showLoading(true);
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        try {
            const user = await this.authenticateUser(email, password);
            if (user) {
                this.setUserSession(user);
                this.showSuccess('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                this.showError('Invalid email or password');
            }
        } catch (error) {
            this.showError('Login failed. Please try again.');
            console.error('Login error:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async handleRegister(event) {
        event.preventDefault();
        this.showLoading(true);
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validate passwords match
        if (password !== confirmPassword) {
            this.showError('Passwords do not match');
            this.showLoading(false);
            return;
        }
        
        // Validate password strength
        if (!this.isPasswordStrong(password)) {
            this.showError('Password must be at least 8 characters with uppercase, lowercase, and number');
            this.showLoading(false);
            return;
        }
        
        try {
            const user = await this.createUser(name, email, password);
            if (user) {
                this.setUserSession(user);
                this.showSuccess('Account created successfully! Redirecting...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                this.showError('Registration failed. Email may already exist.');
            }
        } catch (error) {
            this.showError('Registration failed. Please try again.');
            console.error('Registration error:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async handleForgotPassword(event) {
        event.preventDefault();
        this.showLoading(true);
        
        const email = document.getElementById('forgotEmail').value;
        
        try {
            await this.sendPasswordReset(email);
            this.showSuccess('Password reset link sent to your email');
            setTimeout(() => {
                this.showLogin();
            }, 2000);
        } catch (error) {
            this.showError('Failed to send reset link. Please try again.');
            console.error('Password reset error:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async authenticateUser(email, password) {
        // Get users from localStorage
        const users = this.getUsers();
        const user = users.find(u => u.email === email);
        
        if (user && await this.verifyPassword(password, user.passwordHash)) {
            return {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt
            };
        }
        
        return null;
    }

    async createUser(name, email, password) {
        // Check if user already exists
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            return null;
        }
        
        // Create new user
        const user = {
            id: this.generateUserId(),
            name: name,
            email: email,
            passwordHash: await this.hashPassword(password),
            createdAt: new Date().toISOString(),
            preferences: {
                currency: 'USD',
                theme: 'light'
            }
        };
        
        // Save user
        users.push(user);
        this.saveUsers(users);
        
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        };
    }

    async sendPasswordReset(email) {
        // In a real app, this would send an email
        // For now, we'll just simulate it
        console.log(`Password reset requested for: ${email}`);
        
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(resolve, 1000);
        });
    }

    setUserSession(user) {
        this.currentUser = user;
        this.isAuthenticated = true;
        
        // Store session in localStorage
        localStorage.setItem('familyBudgetUser', JSON.stringify(user));
        localStorage.setItem('familyBudgetSession', JSON.stringify({
            isAuthenticated: true,
            loginTime: new Date().toISOString()
        }));
    }

    checkExistingSession() {
        const session = localStorage.getItem('familyBudgetSession');
        const user = localStorage.getItem('familyBudgetUser');
        
        if (session && user) {
            const sessionData = JSON.parse(session);
            const userData = JSON.parse(user);
            
            // Check if session is still valid (24 hours)
            const loginTime = new Date(sessionData.loginTime);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            if (hoursDiff < 24) {
                this.currentUser = userData;
                this.isAuthenticated = true;
                
                // Redirect to main app if already logged in
                if (window.location.pathname.includes('auth.html')) {
                    window.location.href = 'index.html';
                }
            } else {
                this.logout();
            }
        }
    }

    logout() {
        this.currentUser = null;
        this.isAuthenticated = false;
        localStorage.removeItem('familyBudgetUser');
        localStorage.removeItem('familyBudgetSession');
        localStorage.removeItem('familyBudgetData');
        
        // Redirect to auth page
        if (!window.location.pathname.includes('auth.html')) {
            window.location.href = 'auth.html';
        }
    }

    async hashPassword(password) {
        // Simple hash function (in production, use bcrypt or similar)
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async verifyPassword(password, hash) {
        const passwordHash = await this.hashPassword(password);
        return passwordHash === hash;
    }

    isPasswordStrong(password) {
        return password.length >= 8 && 
               /[A-Z]/.test(password) && 
               /[a-z]/.test(password) && 
               /[0-9]/.test(password);
    }

    checkPasswordStrength(password) {
        const strengthDiv = document.getElementById('passwordStrength');
        if (!strengthDiv) return;
        
        if (password.length === 0) {
            strengthDiv.innerHTML = '';
            return;
        }
        
        let strength = 0;
        let strengthText = '';
        let strengthClass = '';
        
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        if (strength < 3) {
            strengthText = 'Weak';
            strengthClass = 'strength-weak';
        } else if (strength < 5) {
            strengthText = 'Medium';
            strengthClass = 'strength-medium';
        } else {
            strengthText = 'Strong';
            strengthClass = 'strength-strong';
        }
        
        strengthDiv.innerHTML = `<span class="${strengthClass}">${strengthText}</span>`;
    }

    getUsers() {
        const users = localStorage.getItem('familyBudgetUsers');
        return users ? JSON.parse(users) : [];
    }

    saveUsers(users) {
        localStorage.setItem('familyBudgetUsers', JSON.stringify(users));
    }

    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.toggle('show', show);
        }
    }

    showError(message) {
        this.clearErrors();
        
        // Find the active form and show error
        const activeForm = document.querySelector('.auth-form.active');
        if (activeForm) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message show';
            errorDiv.textContent = message;
            activeForm.insertBefore(errorDiv, activeForm.firstChild);
        }
    }

    showSuccess(message) {
        const successDiv = document.getElementById('successMessage');
        if (successDiv) {
            successDiv.textContent = message;
            successDiv.classList.add('show');
        }
    }

    clearErrors() {
        document.querySelectorAll('.error-message').forEach(error => {
            error.remove();
        });
        
        const successDiv = document.getElementById('successMessage');
        if (successDiv) {
            successDiv.classList.remove('show');
        }
    }
}

// Initialize authentication manager
const authManager = new AuthManager();

// Export for use in other files
window.AuthManager = AuthManager;
window.authManager = authManager;

