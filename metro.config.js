// This replaces `const { getDefaultConfig } = require('expo/metro-config');`
const { getSentryExpoConfig } = require("@sentry/react-native/metro");

// This replaces `const config = getDefaultConfig(__dirname);`
const config = getSentryExpoConfig(__dirname);

// Metro resolves package "exports" by default (SDK 53+), which picks tslib's
// ESM wrapper. Its default import is undefined under Metro, so aws-amplify v5
// crashes with "Cannot read property '__extends' of undefined". Resolve tslib
// via "main" (the CommonJS build) instead.
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
    const resolve = defaultResolveRequest ?? context.resolveRequest;
    if (moduleName === "tslib") {
        return resolve(
            { ...context, unstable_enablePackageExports: false },
            moduleName,
            platform
        );
    }
    return resolve(context, moduleName, platform);
};

module.exports = config;
