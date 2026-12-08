# Pkup customer page

Open `index.html` in a browser to use the customer page. It saves customer profiles and pickup requests in that browser's local storage; no server or email delivery is used.

## Install Pkup as an app

- **Installable web app:** Visit https://pragyan2013.github.io/pkup-food-reuse/ over HTTPS. On supported browsers, open Settings and choose **Install Pkup** when the button appears. On iPhone/iPad, use the browser's Share menu and choose **Add to Home Screen**. The service worker caches the app shell after the first online visit; Google Maps still needs an internet connection.
- **Android app project:** The Android Studio project is in `android-app/`. Open that folder in Android Studio, install Android SDK Platform 35 if prompted, wait for Gradle sync, then choose **Build > Build App Bundle(s) / APK(s) > Build APK(s)**. The debug APK is written to `app/build/outputs/apk/debug/`.
- The Android wrapper loads the published website and requires internet access. Its WebView storage is separate from the regular browser and from other devices.
- Both app formats keep the existing browser-only behavior. They do not add Firebase, shared data, email notifications, or secure admin authentication.

After signing in, use the dashboard shortcuts to start a pickup request. The Pickups page lets you search your request history and filter by status. The chatbot accepts English, Romanized Hindi, and Hindi in Devanagari, and replies in the matching language/script. Its answers are local help text rather than a live support service.

Pickup requests require a contact number. Food provider/location is optional; the customer's saved account location remains the pickup address.

The login/register screen includes a Google Maps preview. During registration, enter a location and select **Show map**; during login, enter the registered email and select **Show saved location**. The location is sent to Google only when you request the map, and an internet connection is required.

## Important limits

- After Create account is selected, registration asks the customer to confirm the location they entered. They can continue or edit it. The next step asks for a temporary PIN (`1234`); the code is shown in the browser, not emailed, so it does not verify email ownership. After entering it, the new account is signed in automatically and remains signed in in that browser until logout. There is no password; anyone using this browser can open a saved profile.
- Profiles and pickup requests do not sync to another browser or device. Clearing browser site data may erase them.
- Pickup records stay in this browser. Driver tracking and delivery confirmation are not connected.
- Real email verification can be added later with an email delivery service.
- The Admin page is a browser-only prototype in `index.html`. Its local allowlist always includes `pragyan.mishra2013@gmail.com`; admins can add other email addresses, view customer emails and saved locations alongside profiles, alerts, and pickup requests, and mark requests delivered to Sabari Hut. An added address also needs a customer profile in this browser to sign in. The fixed owner cannot be removed through the page.
- New pickup requests create an in-app admin alert with an unread count and a mark-as-read control. These alerts only cover requests stored in this browser; no email is sent and they do not sync across devices.
- Admin access is not secure: sign-in does not verify email ownership, and browser storage or page code can be changed by anyone with access to the browser. Do not use this prototype to protect real customer data. Admins and records are not shared across devices; real owner-only access requires server-backed authentication and shared storage.
