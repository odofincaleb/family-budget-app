// Security Module for Family Budget App
class SecurityManager {
    constructor() {
        this.encryptionKey = null;
        this.sessionTimeout = 24 * 60 * 60 * 1000; // 24 hours
        this.maxLoginAttempts = 5;
        this.lockoutDuration = 15 * 60 * 1000; // 15 minutes
        this.init();
    }

    init() {
        this.generateEncryptionKey();
        this.setupSecurityChecks();
        this.monitorSession();
    }

    generateEncryptionKey() {
        // Generate a unique encryption key for this session
        const key = localStorage.getItem('familyBudgetEncryptionKey');
        if (!key) {
            const newKey = this.createSecureKey();
            localStorage.setItem('familyBudgetEncryptionKey', newKey);
            this.encryptionKey = newKey;
        } else {
            this.encryptionKey = key;
        }
    }

    createSecureKey() {
        // Generate a secure random key
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }

    setupSecurityChecks() {
        // Check for suspicious activity
        this.checkForSuspiciousActivity();
        
        // Validate session integrity
        this.validateSession();
        
        // Setup automatic logout
        this.setupAutoLogout();
    }

    checkForSuspiciousActivity() {
        // Check for multiple failed login attempts
        const failedAttempts = this.getFailedLoginAttempts();
        if (failedAttempts >= this.maxLoginAttempts) {
            this.handleSecurityBreach('Multiple failed login attempts');
            return;
        }
        
        // Check for session hijacking
        this.checkSessionIntegrity();
    }

    checkSessionIntegrity() {
        // Check if session token is valid
        const sessionToken = localStorage.getItem('familyBudgetSessionToken');
        if (!sessionToken) {
            this.handleSecurityBreach('Invalid session token');
            return;
        }
        
        // Check session expiration
        const sessionData = JSON.parse(sessionToken);
        const now = Date.now();
        if (now > sessionData.expires) {
            this.handleSecurityBreach('Session expired');
            return;
        }
        
        // Check for suspicious activity
        this.checkForSuspiciousActivity();
    }

    getFailedLoginAttempts() {
        const attempts = localStorage.getItem('familyBudgetFailedAttempts');
        if (!attempts) return 0;
        
        const data = JSON.parse(attempts);
        const now = Date.now();
        
        // Clear old attempts
        if (now - data.lastAttempt > this.lockoutDuration) {
            localStorage.removeItem('familyBudgetFailedAttempts');
            return 0;
        }
        
        return data.count;
    }

    recordFailedLoginAttempt() {
        const attempts = this.getFailedLoginAttempts();
        const data = {
            count: attempts + 1,
            lastAttempt: Date.now()
        };
        
        localStorage.setItem('familyBudgetFailedAttempts', JSON.stringify(data));
        
        if (attempts + 1 >= this.maxLoginAttempts) {
            this.handleSecurityBreach('Account locked due to multiple failed attempts');
        }
    }

    clearFailedLoginAttempts() {
        localStorage.removeItem('familyBudgetFailedAttempts');
    }

    handleSecurityBreach(reason) {
        console.warn('Security breach detected:', reason);
        
        // Log the user out
        if (typeof authManager !== 'undefined') {
            authManager.logout();
        }
        
        // Clear sensitive data
        this.clearSensitiveData();
        
        // Show security alert
        this.showSecurityAlert(reason);
    }

    showSecurityAlert(reason) {
        const alert = document.createElement('div');
        alert.className = 'security-alert';
        alert.innerHTML = `
            <div class="security-alert-content">
                <h3>🔒 Security Alert</h3>
                <p>${reason}</p>
                <p>For your security, you have been logged out.</p>
                <button onclick="this.parentElement.parentElement.remove()">OK</button>
            </div>
        `;
        
        // Add styles
        alert.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        document.body.appendChild(alert);
    }

    validateSession() {
        const session = localStorage.getItem('familyBudgetSession');
        if (!session) return false;
        
        try {
            const sessionData = JSON.parse(session);
            const now = Date.now();
            const loginTime = new Date(sessionData.loginTime).getTime();
            
            // Check if session has expired
            if (now - loginTime > this.sessionTimeout) {
                this.handleSessionExpired();
                return false;
            }
            
            // Check session integrity
            if (!this.verifySessionIntegrity(sessionData)) {
                this.handleSecurityBreach('Invalid session detected');
                return false;
            }
            
            return true;
        } catch (error) {
            console.error('Session validation error:', error);
            this.handleSecurityBreach('Corrupted session data');
            return false;
        }
    }

    verifySessionIntegrity(sessionData) {
        // Verify session hasn't been tampered with
        const expectedFields = ['isAuthenticated', 'loginTime'];
        return expectedFields.every(field => sessionData.hasOwnProperty(field));
    }

    handleSessionExpired() {
        console.log('Session expired');
        
        if (typeof authManager !== 'undefined') {
            authManager.logout();
        }
        
        // Show session expired message
        this.showSessionExpiredMessage();
    }

    showSessionExpiredMessage() {
        const message = document.createElement('div');
        message.className = 'session-expired';
        message.innerHTML = `
            <div class="session-expired-content">
                <h3>⏰ Session Expired</h3>
                <p>Your session has expired for security reasons.</p>
                <p>Please log in again to continue.</p>
                <button onclick="window.location.href='auth.html'">Login</button>
            </div>
        `;
        
        // Add styles
        message.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;
        
        document.body.appendChild(message);
    }

    monitorSession() {
        // Check session every 5 minutes
        setInterval(() => {
            if (!this.validateSession()) {
                return;
            }
            
            // Update last activity
            this.updateLastActivity();
        }, 5 * 60 * 1000);
    }

    updateLastActivity() {
        const session = localStorage.getItem('familyBudgetSession');
        if (session) {
            const sessionData = JSON.parse(session);
            sessionData.lastActivity = new Date().toISOString();
            localStorage.setItem('familyBudgetSession', JSON.stringify(sessionData));
        }
    }

    setupAutoLogout() {
        // Auto logout after inactivity
        let inactivityTimer;
        
        const resetTimer = () => {
            clearTimeout(inactivityTimer);
            inactivityTimer = setTimeout(() => {
                this.handleSessionExpired();
            }, this.sessionTimeout);
        };
        
        // Reset timer on user activity
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetTimer, true);
        });
        
        // Start the timer
        resetTimer();
    }

    encryptData(data) {
        if (!this.encryptionKey) return data;
        
        try {
            const jsonString = JSON.stringify(data);
            const encrypted = this.simpleEncrypt(jsonString, this.encryptionKey);
            return encrypted;
        } catch (error) {
            console.error('Encryption error:', error);
            return data;
        }
    }

    decryptData(encryptedData) {
        if (!this.encryptionKey) return encryptedData;
        
        try {
            const decrypted = this.simpleDecrypt(encryptedData, this.encryptionKey);
            return JSON.parse(decrypted);
        } catch (error) {
            console.error('Decryption error:', error);
            return encryptedData;
        }
    }

    simpleEncrypt(text, key) {
        // Simple XOR encryption (not for production use)
        let result = '';
        for (let i = 0; i < text.length; i++) {
            result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
        }
        return btoa(result);
    }

    simpleDecrypt(encryptedText, key) {
        // Simple XOR decryption
        const text = atob(encryptedText);
        let result = '';
        for (let i = 0; i < text.length; i++) {
            result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
        }
        return result;
    }

    clearSensitiveData() {
        // Clear sensitive data from localStorage
        const sensitiveKeys = [
            'familyBudgetUser',
            'familyBudgetSession',
            'familyBudgetEncryptionKey',
            'familyBudgetFailedAttempts'
        ];
        
        sensitiveKeys.forEach(key => {
            localStorage.removeItem(key);
        });
    }

    // Data validation
    validateUserInput(input, type) {
        const validators = {
            email: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
            password: (password) => password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password),
            name: (name) => name.length >= 2 && /^[a-zA-Z\s]+$/.test(name),
            amount: (amount) => !isNaN(amount) && amount >= 0
        };
        
        return validators[type] ? validators[type](input) : true;
    }

    sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        
        // Remove potentially dangerous characters
        return input
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
            .replace(/<[^>]*>/g, '')
            .trim();
    }

    // Audit logging
    logSecurityEvent(event, details = {}) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            event: event,
            details: details,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        // Store in localStorage (in production, send to server)
        const logs = this.getSecurityLogs();
        logs.push(logEntry);
        
        // Keep only last 100 logs
        if (logs.length > 100) {
            logs.splice(0, logs.length - 100);
        }
        
        localStorage.setItem('familyBudgetSecurityLogs', JSON.stringify(logs));
    }

    getSecurityLogs() {
        const logs = localStorage.getItem('familyBudgetSecurityLogs');
        return logs ? JSON.parse(logs) : [];
    }
}

// Initialize security manager
const securityManager = new SecurityManager();

// Export for use in other files
window.SecurityManager = SecurityManager;
window.securityManager = securityManager;

