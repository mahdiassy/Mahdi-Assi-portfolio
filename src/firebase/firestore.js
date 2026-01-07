import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

/**
 * Add a new contact form submission to Firestore
 * @param {Object} formData - The form data to submit
 * @returns {Promise} - Promise that resolves when the document is added
 */
export const submitContactForm = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...formData,
      timestamp: serverTimestamp(),
      status: 'new',
      read: false
    });
    
    console.log('Document written with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding document: ', error);
    throw error;
  }
};

/**
 * Add a newsletter subscription to Firestore
 * @param {string} email - The email to subscribe
 * @returns {Promise} - Promise that resolves when the document is added
 */
export const subscribeToNewsletter = async (email) => {
  try {
    const docRef = await addDoc(collection(db, 'newsletter'), {
      email,
      timestamp: serverTimestamp(),
      status: 'active'
    });
    
    console.log('Newsletter subscription added with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding newsletter subscription: ', error);
    throw error;
  }
};
