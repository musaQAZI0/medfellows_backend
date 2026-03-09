const { getDefaultConfig } = require("expo/metro-config");

// Prevent Metro from crawling the embedded legacy project folder (and Mac resource forks),
// which can cause Haste module naming collisions during bundling.
let exclusionList = null;
try {
  const ex = require("metro-config/src/defaults/exclusionList");
  exclusionList = ex.exclusionList || ex;
} catch (e) {
  exclusionList = null;
}

const config = getDefaultConfig(__dirname);

if (exclusionList) {
  config.resolver = config.resolver || {};
  config.resolver.blockList = exclusionList([
    /.*[\\/]MedFellowsApp-feat-TTSV1 2[\\/].*/,
    /.*[\\/]__MACOSX[\\/].*/,
  ]);
}

module.exports = config;
