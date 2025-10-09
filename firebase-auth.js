// Firebase Authentication Service
class FirebaseAuthService {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    // Listen for auth state changes
    firebase.onAuthStateChanged(firebase.auth, (user) => {
      this.currentUser = user;
      if (user) {
        console.log('User signed in:', user.email);
        this.onUserSignedIn(user);
      } else {
        console.log('User signed out');
        this.onUserSignedOut();
      }
    });
    
    // Check if user is already authenticated on init
    const currentUser = firebase.auth.currentUser;
    if (currentUser) {
      this.currentUser = currentUser;
      console.log('User already authenticated:', currentUser.email);
    }
  }

  // Register new user
  async register(email, password, userData = {}) {
    try {
      const userCredential = await firebase.createUserWithEmailAndPassword(firebase.auth, email, password);
      const user = userCredential.user;
      
      // Create user profile in Firestore
      await this.createUserProfile(user.uid, {
        email: user.email,
        displayName: userData.displayName || '',
        createdAt: new Date(),
        preferences: {
          currency: 'USD',
          theme: 'light',
          notifications: true
        }
      });

      return { success: true, user: user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  }

  // Login user
  async login(email, password) {
    try {
      console.log('Firebase login attempt for:', email);
      console.log('Firebase auth object:', firebase.auth);
      console.log('Firebase signInWithEmailAndPassword function:', firebase.signInWithEmailAndPassword);
      
      const userCredential = await firebase.signInWithEmailAndPassword(firebase.auth, email, password);
      console.log('Login successful, user:', userCredential.user);
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  }

  // Logout user
  async logout() {
    try {
      await firebase.signOut(firebase.auth);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  }

  // Create user profile in Firestore
  async createUserProfile(uid, profileData) {
    try {
      await firebase.setDoc(firebase.doc(firebase.db, 'users', uid), profileData);
      console.log('User profile created:', uid);
    } catch (error) {
      console.error('Error creating user profile:', error);
    }
  }

  // Get user profile
  async getUserProfile(uid) {
    try {
      const docRef = firebase.doc(firebase.db, 'users', uid);
      const docSnap = await firebase.getDoc(docRef);
      
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data() };
      } else {
        return { success: false, error: 'User profile not found' };
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      return { success: false, error: error.message };
    }
  }

  // Update user profile
  async updateUserProfile(uid, updateData) {
    try {
      const docRef = firebase.doc(firebase.db, 'users', uid);
      await firebase.updateDoc(docRef, updateData);
      return { success: true };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return { success: false, error: error.message };
    }
  }

  // Callbacks for auth state changes
  onUserSignedIn(user) {
    // Update UI to show user is logged in
    if (typeof window.updateAuthUI === 'function') {
      window.updateAuthUI(user);
    }
  }

  onUserSignedOut() {
    // Update UI to show user is logged out
    if (typeof window.updateAuthUI === 'function') {
      window.updateAuthUI(null);
    }
  }

  // Get current user
  getCurrentUser() {
    return this.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return this.currentUser !== null;
  }
}

// Initialize Firebase Auth Service
window.firebaseAuthService = new FirebaseAuthService();
