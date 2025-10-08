// Firebase Data Service for User Data Management
class FirebaseDataService {
  constructor() {
    this.currentUser = null;
  }

  // Set current user
  setUser(user) {
    this.currentUser = user;
  }

  // Get user data collection path
  getUserDataPath(collection) {
    if (!this.currentUser) {
      throw new Error('No authenticated user');
    }
    return `users/${this.currentUser.uid}/${collection}`;
  }

  // Save budget data
  async saveBudgetData(data) {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('budget'), 'main');
      await firebase.setDoc(docRef, {
        ...data,
        lastUpdated: new Date(),
        userId: this.currentUser.uid
      });
      return { success: true };
    } catch (error) {
      console.error('Error saving budget data:', error);
      return { success: false, error: error.message };
    }
  }

  // Load budget data
  async loadBudgetData() {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('budget'), 'main');
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data() };
      } else {
        return { success: true, data: null };
      }
    } catch (error) {
      console.error('Error loading budget data:', error);
      return { success: false, error: error.message };
    }
  }

  // Save goals data
  async saveGoalsData(goals) {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('goals'), 'main');
      await firebase.setDoc(docRef, {
        goals: goals,
        lastUpdated: new Date(),
        userId: this.currentUser.uid
      });
      return { success: true };
    } catch (error) {
      console.error('Error saving goals data:', error);
      return { success: false, error: error.message };
    }
  }

  // Load goals data
  async loadGoalsData() {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('goals'), 'main');
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data().goals || [] };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error loading goals data:', error);
      return { success: false, error: error.message };
    }
  }

  // Save bills data
  async saveBillsData(bills) {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('bills'), 'main');
      await firebase.setDoc(docRef, {
        bills: bills,
        lastUpdated: new Date(),
        userId: this.currentUser.uid
      });
      return { success: true };
    } catch (error) {
      console.error('Error saving bills data:', error);
      return { success: false, error: error.message };
    }
  }

  // Load bills data
  async loadBillsData() {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('bills'), 'main');
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data().bills || [] };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error loading bills data:', error);
      return { success: false, error: error.message };
    }
  }

  // Save settings data
  async saveSettingsData(settings) {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('settings'), 'main');
      await firebase.setDoc(docRef, {
        ...settings,
        lastUpdated: new Date(),
        userId: this.currentUser.uid
      });
      return { success: true };
    } catch (error) {
      console.error('Error saving settings data:', error);
      return { success: false, error: error.message };
    }
  }

  // Load settings data
  async loadSettingsData() {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('settings'), 'main');
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data() };
      } else {
        return { success: true, data: null };
      }
    } catch (error) {
      console.error('Error loading settings data:', error);
      return { success: false, error: error.message };
    }
  }

  // Save alerts data
  async saveAlertsData(alerts) {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('alerts'), 'main');
      await firebase.setDoc(docRef, {
        alerts: alerts,
        lastUpdated: new Date(),
        userId: this.currentUser.uid
      });
      return { success: true };
    } catch (error) {
      console.error('Error saving alerts data:', error);
      return { success: false, error: error.message };
    }
  }

  // Load alerts data
  async loadAlertsData() {
    try {
      const docRef = firebase.doc(firebase.db, this.getUserDataPath('alerts'), 'main');
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data().alerts || [] };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error loading alerts data:', error);
      return { success: false, error: error.message };
    }
  }

  // Export all user data
  async exportUserData() {
    try {
      const [budgetResult, goalsResult, billsResult, settingsResult, alertsResult] = await Promise.all([
        this.loadBudgetData(),
        this.loadGoalsData(),
        this.loadBillsData(),
        this.loadSettingsData(),
        this.loadAlertsData()
      ]);

      const exportData = {
        budget: budgetResult.success ? budgetResult.data : null,
        goals: goalsResult.success ? goalsResult.data : [],
        bills: billsResult.success ? billsResult.data : [],
        settings: settingsResult.success ? settingsResult.data : null,
        alerts: alertsResult.success ? alertsResult.data : [],
        exportDate: new Date(),
        userId: this.currentUser.uid
      };

      return { success: true, data: exportData };
    } catch (error) {
      console.error('Error exporting user data:', error);
      return { success: false, error: error.message };
    }
  }

  // Import user data
  async importUserData(importData) {
    try {
      const promises = [];

      if (importData.budget) {
        promises.push(this.saveBudgetData(importData.budget));
      }
      if (importData.goals) {
        promises.push(this.saveGoalsData(importData.goals));
      }
      if (importData.bills) {
        promises.push(this.saveBillsData(importData.bills));
      }
      if (importData.settings) {
        promises.push(this.saveSettingsData(importData.settings));
      }
      if (importData.alerts) {
        promises.push(this.saveAlertsData(importData.alerts));
      }

      await Promise.all(promises);
      return { success: true };
    } catch (error) {
      console.error('Error importing user data:', error);
      return { success: false, error: error.message };
    }
  }
}

// Initialize Firebase Data Service
window.firebaseDataService = new FirebaseDataService();
