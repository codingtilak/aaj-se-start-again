# Social Thoughts

A lightweight Twitter/Threads-style thought-sharing app built with React + Firebase.

## Features included
- Email/password auth with Firebase Authentication.
- Profile setup (name, username, avatar URL, bio) with username reservation.
- Feed with short posts (thoughts), likes, flags, and reply count.
- Profile page with user details and authored thoughts.
- Username search.
- Notifications feed with read/unread support.
- Basic Firestore security rules and indexes.

## Run locally
1. Copy `.env.example` to `.env` and set Firebase credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```

## Firestore collections
- `users/{uid}`
- `usernames/{usernameLowercase}`
- `posts/{postId}`
- `replies/{replyId}`
- `notifications/{notificationId}`
