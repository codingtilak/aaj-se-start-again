# Modern Thought-Sharing Social App — Recommended Folder Structure

```text
social-thoughts/
├─ .github/
│  └─ workflows/
│     ├─ ci.yml
│     └─ deploy.yml
├─ public/
│  ├─ favicon.ico
│  ├─ manifest.json
│  └─ robots.txt
├─ firestore/
│  ├─ indexes.json
│  ├─ firestore.rules
│  └─ storage.rules
├─ docs/
│  ├─ architecture.md
│  ├─ data-model.md
│  ├─ security-checklist.md
│  └─ rollout-plan.md
├─ scripts/
│  ├─ seed-dev-data.mjs
│  ├─ backfill-usernames.mjs
│  └─ clean-soft-deleted-posts.mjs
├─ src/
│  ├─ app/
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  ├─ router.jsx
│  │  └─ providers/
│  │     ├─ AuthProvider.jsx
│  │     ├─ ThemeProvider.jsx
│  │     └─ NotificationProvider.jsx
│  ├─ assets/
│  │  ├─ icons/
│  │  └─ images/
│  ├─ components/
│  │  ├─ common/
│  │  │  ├─ Button.jsx
│  │  │  ├─ Input.jsx
│  │  │  ├─ Avatar.jsx
│  │  │  ├─ Modal.jsx
│  │  │  ├─ Loader.jsx
│  │  │  └─ EmptyState.jsx
│  │  ├─ layout/
│  │  │  ├─ Navbar.jsx
│  │  │  ├─ Sidebar.jsx
│  │  │  └─ AppShell.jsx
│  │  ├─ posts/
│  │  │  ├─ PostComposer.jsx
│  │  │  ├─ PostCard.jsx
│  │  │  ├─ PostActions.jsx
│  │  │  ├─ ReplyList.jsx
│  │  │  └─ ReplyComposerModal.jsx
│  │  ├─ profile/
│  │  │  ├─ ProfileHeader.jsx
│  │  │  ├─ FollowButton.jsx
│  │  │  └─ ProfileStats.jsx
│  │  ├─ notifications/
│  │  │  ├─ NotificationItem.jsx
│  │  │  └─ NotificationBadge.jsx
│  │  └─ users/
│  │     ├─ UserCard.jsx
│  │     └─ UserSearchResult.jsx
│  ├─ features/
│  │  ├─ auth/
│  │  │  ├─ pages/
│  │  │  │  ├─ LoginPage.jsx
│  │  │  │  ├─ RegisterPage.jsx
│  │  │  │  └─ CompleteProfilePage.jsx
│  │  │  ├─ hooks/
│  │  │  │  └─ useAuth.js
│  │  │  ├─ services/
│  │  │  │  └─ auth.service.js
│  │  │  └─ validators/
│  │  │     └─ auth.schema.js
│  │  ├─ feed/
│  │  │  ├─ pages/
│  │  │  │  └─ FeedPage.jsx
│  │  │  ├─ hooks/
│  │  │  │  └─ useFeed.js
│  │  │  └─ services/
│  │  │     └─ feed.service.js
│  │  ├─ posts/
│  │  │  ├─ hooks/
│  │  │  │  ├─ useCreatePost.js
│  │  │  │  ├─ useLikePost.js
│  │  │  │  ├─ useFlagPost.js
│  │  │  │  └─ useReplies.js
│  │  │  ├─ services/
│  │  │  │  ├─ posts.service.js
│  │  │  │  └─ replies.service.js
│  │  │  └─ validators/
│  │  │     ├─ post.schema.js
│  │  │     └─ reply.schema.js
│  │  ├─ profile/
│  │  │  ├─ pages/
│  │  │  │  └─ ProfilePage.jsx
│  │  │  ├─ hooks/
│  │  │  │  └─ useProfile.js
│  │  │  └─ services/
│  │  │     └─ profile.service.js
│  │  ├─ follow/
│  │  │  ├─ hooks/
│  │  │  │  └─ useFollow.js
│  │  │  └─ services/
│  │  │     └─ follow.service.js
│  │  ├─ notifications/
│  │  │  ├─ pages/
│  │  │  │  └─ NotificationsPage.jsx
│  │  │  ├─ hooks/
│  │  │  │  ├─ useNotifications.js
│  │  │  │  └─ useUnreadCount.js
│  │  │  └─ services/
│  │  │     └─ notifications.service.js
│  │  ├─ search/
│  │  │  ├─ pages/
│  │  │  │  └─ SearchPage.jsx
│  │  │  ├─ hooks/
│  │  │  │  └─ useUserSearch.js
│  │  │  └─ services/
│  │  │     └─ search.service.js
│  │  └─ moderation/
│  │     ├─ hooks/
│  │     │  └─ useModerationRules.js
│  │     └─ services/
│  │        └─ moderation.service.js
│  ├─ firebase/
│  │  ├─ config.js
│  │  ├─ auth.js
│  │  ├─ firestore.js
│  │  ├─ storage.js
│  │  └─ converters/
│  │     ├─ user.converter.js
│  │     ├─ post.converter.js
│  │     ├─ reply.converter.js
│  │     └─ notification.converter.js
│  ├─ hooks/
│  │  ├─ useDebounce.js
│  │  ├─ useInfiniteScroll.js
│  │  ├─ usePagination.js
│  │  └─ useRealtimeCollection.js
│  ├─ lib/
│  │  ├─ constants.js
│  │  ├─ routes.js
│  │  ├─ formatters.js
│  │  ├─ date.js
│  │  └─ logger.js
│  ├─ styles/
│  │  ├─ globals.css
│  │  ├─ themes.css
│  │  └─ animations.css
│  ├─ types/
│  │  ├─ user.types.js
│  │  ├─ post.types.js
│  │  ├─ reply.types.js
│  │  └─ notification.types.js
│  ├─ utils/
│  │  ├─ validators/
│  │  │  ├─ username.js
│  │  │  └─ content.js
│  │  ├─ storage/
│  │  │  └─ imageCompression.js
│  │  └─ security/
│  │     └─ rateLimiter.js
│  └─ tests/
│     ├─ unit/
│     │  ├─ post.service.test.js
│     │  ├─ follow.service.test.js
│     │  └─ notification.service.test.js
│     ├─ integration/
│     │  ├─ auth-flow.test.js
│     │  ├─ post-interactions.test.js
│     │  └─ moderation-flag-threshold.test.js
│     └─ e2e/
│        ├─ feed.spec.js
│        ├─ profile.spec.js
│        └─ notifications.spec.js
├─ .env.example
├─ firebase.json
├─ package.json
├─ vite.config.js
├─ jsconfig.json
├─ README.md
└─ CHANGELOG.md
```

## Suggested Firestore collections (top-level)

```text
users/{uid}
posts/{postId}
replies/{replyId}
notifications/{notificationId}
usernames/{usernameLowercase}  // reservation/index for uniqueness + search
```

## Notes
- Keep usernames in a separate `usernames` collection to enforce uniqueness atomically.
- Store likes/flags as subcollections or map/doc strategy at scale; arrays are okay early but can hit document limits.
- Use Firestore composite indexes for feed (`createdAt desc`) and profile (`uid + createdAt desc`) queries.
- Place moderation threshold logic (10 unique flags => soft delete) in a Cloud Function for trust + consistency.
