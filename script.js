// script.js

import { auth } from './firebase.js';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

(function () {
  const openLoginBtn = document.getElementById('openLogin');
  const loginModal = document.getElementById('loginModal');
  const credentialsForm = document.getElementById('credentialsForm');
  const googleLoginBtn = document.getElementById('googleLogin');

  function openModal() { loginModal.setAttribute('aria-hidden', 'false'); }
  function closeModal() { loginModal.setAttribute('aria-hidden', 'true'); }

  if (openLoginBtn) openLoginBtn.addEventListener('click', openModal);
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));

  if (credentialsForm) {
    credentialsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      
      if (!email || !password) {
        alert("Please enter both email and password.");
        return;
      }

      try {
        await signInWithEmailAndPassword(auth, email, password);
        console.log("User signed in successfully.");
        window.location.replace('main.html');
      } catch (error) {
        // ** THIS IS THE UPDATED PART **
        // If sign-in fails with an invalid credential, we assume the user doesn't exist and create an account.
        if (error.code === 'auth/invalid-credential') {
          console.log("Invalid credential, attempting to create a new account...");
          try {
            await createUserWithEmailAndPassword(auth, email, password);
            console.log('New user account created!');
            alert('Account created! Logging you in...');
            window.location.replace('main.html');
          } catch (signUpError) {
            alert(`Sign up failed: ${signUpError.message}`);
          }
        } else {
          // Handle other unexpected errors
          alert(`Login failed: ${error.message}`);
        }
      }
    });
  }

  if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', async () => {
      const provider = new GoogleAuthProvider();
      try {
        await signInWithPopup(auth, provider);
        window.location.replace('main.html');
      } catch (error) {
        console.error("Google sign-in error:", error);
        alert(`Could not sign in with Google: ${error.message}`);
      }
    });
  }
})();