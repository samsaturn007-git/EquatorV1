# Equator Reels Mobile

React Native client for browsing short videos, posting comments and managing profiles.

Original project reference [Equator](https://github.com/Ritik5Prasad/equator_public).

### Features

Equator App is a powerful, High-performance Social Media app built using React Native. It features:

* 📸 Photo and Video Record Upload
* 🗿 Login with Google / Facebook React Native Node JS Mongoose
* 📱 Highly optimised Typescript Reel Scroll
* 🎞️ Streaming Videos / Uploading Videos and Photos (Chunk upload)
* 🗿 Using High Level Optimisation for react native ( Memoizing , Callbacks)
* 🧩 [Required Initial Setup Must Watch!!!!](https://www.youtube.com/watch?v=QIZDVvZCuI0) (This initial setup is required for all credentials and setup)
* 🎨 Hardcore Caching and Memory management
* 🔍 Fully Typescript
* 🎞️ GIPHY - gif Implementation
* ⚡ Mark Pin Comments, Liked By Author, 
* ❤️ Likes - comments, replies, reels | Follow | Unfollow with Flash Tricks


## Installation

Before you begin, make sure you have Node.js and npm installed on your system.You have setup configuration  Setup (PREFER CHAPTER 1) 

1. Clone this repository to your local machine:

```sh
   git clone https://github.com/samsaturn007-git/equator-reels-mobile.git
```

2. Navigate to the project directory:

```sh
   cd equator-reels-mobile
 ```

3. Configure Google and Facebook sign-in for your app. For Giphy, copy `src/config/giphy.ts` to the ignored `src/config/giphy.native.ts` and supply a restricted public SDK key. Keep server secrets out of the app.

## Running the App

Once you have configured the all files, you can start the server by running:

```sh
npm install --force
```

for iOS
```sh
cd ios && pod install 
```

```sh
npm run android
npm run ios
```

Replace BASE_URL to your cloud deploy equator_app server or local IP address

This will install the necessary dependencies and start the server on the specified port.

Please follow up the Videos on youtube for any confusions

## Contributing

If you'd like to contribute to this project, please fork the repository and create a pull request with your changes. We welcome any contributions, whether it's fixing bugs, adding features, or improving documentation.

## License

This project is licensed under the [MIT License](LICENSE), which means you are free to use, modify, and distribute the code as long as you include the original license in your distribution.

---

Happy coding! If you have any questions or need further assistance, feel free to reach out to us.
