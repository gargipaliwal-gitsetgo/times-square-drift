# Times Square Drift — Firebase build

## Included files
- `index.html`
- `style.css`
- `script.js`
- `firestore.rules`

## What this build connects
- Firebase Authentication using email + password.
- Username is stored as the player's display name (Firebase Auth still uses email for sign-in).
- Cloud Firestore stores each player's save at `players/{uid}`.
- Guest progress remains local and can be migrated during account creation.
- Existing active browser-only profile data is used as the migration source when possible.

## Before deploying
1. In Firebase Console → Authentication → Sign-in method, enable Email/Password.
2. In Firestore Database → Rules, publish the contents of `firestore.rules`.
3. Upload all three app files to the same hosting folder/repository root. Keep their filenames exactly `index.html`, `style.css`, and `script.js`.
4. Test sign-up, sign-in, a game save, and a reload.

The Web App config is included in `index.html`. It is normal for Firebase's web config to be visible in client-side code; Firestore Security Rules are what protect player documents. Do not publish service-account private keys.

## Notes
- This is a first client-side cloud-save integration, not a cheat-proof leaderboard. Do not trust client-submitted scores for competitive rankings without server-side validation (for example, Cloud Functions).
- A Firebase username is currently a display name, not a globally unique username login. Players sign in with their email address.
- Firebase browser SDK scripts load from Google's CDN, so the game needs an internet connection for account/cloud features. Guest gameplay remains local.
