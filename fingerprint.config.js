/**
 * An update over the air reaches only the builds with the same native part. These things do not change
 * the native part, so editing them must not cut the installed apps off from updates.
 */
module.exports = {
  // One update over the air may bring at most 1000 files. When a store version brings more content than that, raise this number:
  // the updates that follow then go only to apps that have those files, and `assetPatternsToBeBundled` starts anew.
  extraSources: [{ type: 'contents', id: 'content', contents: '2', reasons: ['content'] }],
  sourceSkips: ['GitIgnore', 'PackageJsonScriptsAll', 'ExpoConfigVersions', 'ExpoConfigExtraSection'],
};
