// User Management System for Family Budget App
class UserManager {
    constructor() {
        this.currentUser = null;
        this.userPreferences = null;
        this.init();
    }

    init() {
        this.loadCurrentUser();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Check authentication on page load
        if (typeof authManager !== 'undefined') {
            if (!authManager.isAuthenticated) {
                this.redirectToAuth();
                return;
            }
            this.currentUser = authManager.currentUser;
        }
        
        // Setup user profile management
        this.setupProfileManagement();
    }

    loadCurrentUser() {
        const userData = localStorage.getItem('familyBudgetUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.loadUserPreferences();
        }
    }

    loadUserPreferences() {
        const preferences = localStorage.getItem(`familyBudgetPreferences_${this.currentUser.id}`);
        if (preferences) {
            this.userPreferences = JSON.parse(preferences);
        } else {
            // Set default preferences
            this.userPreferences = {
                currency: 'USD',
                currencySymbol: '$',
                currencyPosition: 'before',
                theme: 'light',
                notifications: {
                    email: true,
                    budgetAlerts: true,
                    goalProgress: true,
                    billReminders: true
                },
                privacy: {
                    dataEncryption: true,
                    autoBackup: true,
                    shareData: false
                }
            };
            this.saveUserPreferences();
        }
    }

    saveUserPreferences() {
        if (this.currentUser && this.userPreferences) {
            localStorage.setItem(`familyBudgetPreferences_${this.currentUser.id}`, JSON.stringify(this.userPreferences));
        }
    }

    setupProfileManagement() {
        // Add user profile section to settings if it doesn't exist
        this.addUserProfileToSettings();
    }

    addUserProfileToSettings() {
        // This will be called when the settings page loads
        // We'll add user profile management to the existing settings
    }

    updateUserProfile(profileData) {
        if (!this.currentUser) return false;
        
        try {
            // Update user data
            this.currentUser = {
                ...this.currentUser,
                ...profileData
            };
            
            // Save to localStorage
            localStorage.setItem('familyBudgetUser', JSON.stringify(this.currentUser));
            
            // Update auth manager if available
            if (typeof authManager !== 'undefined') {
                authManager.currentUser = this.currentUser;
            }
            
            return true;
        } catch (error) {
            console.error('Error updating user profile:', error);
            return false;
        }
    }

    updateUserPreferences(preferences) {
        if (!this.currentUser) return false;
        
        try {
            this.userPreferences = {
                ...this.userPreferences,
                ...preferences
            };
            
            this.saveUserPreferences();
            return true;
        } catch (error) {
            console.error('Error updating user preferences:', error);
            return false;
        }
    }

    getUserData() {
        return {
            user: this.currentUser,
            preferences: this.userPreferences
        };
    }

    migrateLocalDataToUser() {
        if (!this.currentUser) return false;
        
        try {
            // Get existing local data
            const localData = localStorage.getItem('familyBudgetData');
            if (localData) {
                const data = JSON.parse(localData);
                
                // Create user-specific data key
                const userDataKey = `familyBudgetData_${this.currentUser.id}`;
                localStorage.setItem(userDataKey, localData);
                
                // Update data references to use user-specific key
                this.updateDataReferences(userDataKey);
                
                // Clear old local data
                localStorage.removeItem('familyBudgetData');
                
                return true;
            }
        } catch (error) {
            console.error('Error migrating data:', error);
        }
        
        return false;
    }

    updateDataReferences(userDataKey) {
        // Update any references to use the new user-specific data key
        // This ensures the app uses the correct data for the logged-in user
        if (typeof updateDataKey === 'function') {
            updateDataKey(userDataKey);
        }
    }

    getUserDataKey() {
        if (!this.currentUser) return 'familyBudgetData';
        return `familyBudgetData_${this.currentUser.id}`;
    }

    exportUserData() {
        if (!this.currentUser) return null;
        
        try {
            const userDataKey = this.getUserDataKey();
            const data = localStorage.getItem(userDataKey);
            const preferences = this.userPreferences;
            
            return {
                user: this.currentUser,
                preferences: preferences,
                budgetData: data ? JSON.parse(data) : null,
                exportDate: new Date().toISOString(),
                version: '1.0'
            };
        } catch (error) {
            console.error('Error exporting user data:', error);
            return null;
        }
    }

    importUserData(importData) {
        if (!this.currentUser) return false;
        
        try {
            // Validate import data
            if (!importData.user || !importData.budgetData) {
                throw new Error('Invalid import data');
            }
            
            // Import budget data
            const userDataKey = this.getUserDataKey();
            localStorage.setItem(userDataKey, JSON.stringify(importData.budgetData));
            
            // Import preferences if available
            if (importData.preferences) {
                this.userPreferences = importData.preferences;
                this.saveUserPreferences();
            }
            
            return true;
        } catch (error) {
            console.error('Error importing user data:', error);
            return false;
        }
    }

    deleteUserAccount() {
        if (!this.currentUser) return false;
        
        try {
            const userId = this.currentUser.id;
            
            // Remove user-specific data
            localStorage.removeItem(`familyBudgetData_${userId}`);
            localStorage.removeItem(`familyBudgetPreferences_${userId}`);
            
            // Remove from users list
            const users = this.getUsers();
            const updatedUsers = users.filter(u => u.id !== userId);
            localStorage.setItem('familyBudgetUsers', JSON.stringify(updatedUsers));
            
            // Logout user
            if (typeof authManager !== 'undefined') {
                authManager.logout();
            }
            
            return true;
        } catch (error) {
            console.error('Error deleting user account:', error);
            return false;
        }
    }

    getUsers() {
        const users = localStorage.getItem('familyBudgetUsers');
        return users ? JSON.parse(users) : [];
    }

    redirectToAuth() {
        if (!window.location.pathname.includes('auth.html')) {
            window.location.href = 'auth.html';
        }
    }

    // Security methods
    encryptSensitiveData(data) {
        if (!this.userPreferences?.privacy?.dataEncryption) {
            return data;
        }
        
        try {
            // Simple encryption (in production, use proper encryption)
            const encrypted = btoa(JSON.stringify(data));
            return encrypted;
        } catch (error) {
            console.error('Error encrypting data:', error);
            return data;
        }
    }

    decryptSensitiveData(encryptedData) {
        if (!this.userPreferences?.privacy?.dataEncryption) {
            return encryptedData;
        }
        
        try {
            const decrypted = JSON.parse(atob(encryptedData));
            return decrypted;
        } catch (error) {
            console.error('Error decrypting data:', error);
            return encryptedData;
        }
    }

    // Notification preferences
    updateNotificationPreferences(notifications) {
        if (!this.userPreferences) return false;
        
        this.userPreferences.notifications = {
            ...this.userPreferences.notifications,
            ...notifications
        };
        
        this.saveUserPreferences();
        return true;
    }

    canSendNotification(type) {
        if (!this.userPreferences?.notifications) return false;
        
        const notificationTypes = {
            'budget': 'budgetAlerts',
            'goal': 'goalProgress',
            'bill': 'billReminders',
            'email': 'email'
        };
        
        const setting = notificationTypes[type];
        return this.userPreferences.notifications[setting] || false;
    }
}

// Initialize user manager
const userManager = new UserManager();

// Export for use in other files
window.UserManager = UserManager;
window.userManager = userManager;

