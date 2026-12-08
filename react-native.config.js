module.exports = {
    dependencies: {
        // Pulled in transitively by aws-amplify v5 but unused by the app.
        // Its podspec depends on RCT-Folly, which RN 0.81's prebuilt core
        // no longer provides, so it breaks pod install.
        "@aws-amplify/rtn-push-notification": {
            platforms: { ios: null, android: null },
        },
    },
};
