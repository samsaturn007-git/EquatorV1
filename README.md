# Equator Reels · Mobile

A React Native client for recording and browsing short videos. A viewer can move from a full-screen reel into its comments, reply to a thread and return to the feed.

**React Native** · **TypeScript** · **Redux Toolkit** · [Companion API](https://github.com/samsaturn007-git/equator-reels-api)

## Explore the implementation

- Start in [GlobalFeed](src/components/feed/GlobalFeed.tsx) and follow one video into [ReelItemCard](src/components/feed/ReelItemCard.tsx). These two components separate list behavior from the controls over a single video.
- Follow text entry in [CommentInput](src/components/comment/CommentInput.tsx) and the rendering of a [thread](src/components/comment/CommentItem.tsx).
- Inspect [the Redux API layer](src/redux/) to see how the client talks to the backend.

## Run on a device

1. Install Node.js and the native toolchain for your target. Use Android Studio and a JDK for Android, or Xcode and CocoaPods for iOS.
2. Start the companion API. Check [serverConfig.ts](src/config/serverConfig.ts) and the API base URL. Android emulators reach the host through `10.0.2.2`, iOS simulators can use `localhost`, and physical devices need a reachable host address.
3. Configure Google and Facebook sign-in for your app. For GIF search, copy `src/config/giphy.ts` to the ignored `src/config/giphy.native.ts` and supply a restricted public SDK key. Keep signing files and backend secrets local.

```sh
npm install --legacy-peer-deps
# On macOS when targeting iOS
(cd ios && pod install)
npm start
```

In a second terminal run `npm run android` or `npm run ios`. Check camera and microphone permissions on a physical device before testing capture and upload.

## Credits

Adapted from [Equator by Ritik5Prasad](https://github.com/Ritik5Prasad/equator_public). The [original setup walkthrough](https://www.youtube.com/watch?v=QIZDVvZCuI0) covers the native integrations. The upstream documentation references the MIT license. Check upstream terms before redistribution.
