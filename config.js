/* 網站設定。這些值本來就會出現在每個人的瀏覽器裡，不是密碼；真正的保護是資料庫規則。
   scriptUrl：Apps Script 部署後得到的網址，結尾是 /exec。還沒部署就先留著，網站照樣能用，只是原圖還沒備份。 */
window.TRIP_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyCwxPJJMPRMM_JCst-8MiBOdE_Sb6NKCEw',
    authDomain: 'family-trips-f4bd1.firebaseapp.com',
    projectId: 'family-trips-f4bd1',
    storageBucket: 'family-trips-f4bd1.firebasestorage.app',
    messagingSenderId: '43931038264',
    appId: '1:43931038264:web:7ba08614897806f69beccd'
  },
  scriptUrl: 'https://script.google.com/macros/s/AKfycbxL12-Cjv3jakVavecDbJU9dJ6S60F7YbrKutvodKinKEONlG3Rix4rcoL8vIJKXoLY/exec'
};
