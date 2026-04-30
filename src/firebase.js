import { initializeApp } from 'firebase/app'
import { GoogleAuthProvider, getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAYmaqsCsgZg6PDmHl9uHLAmxDXrfDqpBM',
  authDomain: 'flutterdartbythanthrajaani.firebaseapp.com',
  projectId: 'flutterdartbythanthrajaani',
  storageBucket: 'flutterdartbythanthrajaani.firebasestorage.app',
  messagingSenderId: '285624459804',
  appId: '1:285624459804:web:07c9f6c1f65d44abe6f5d9',
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })
