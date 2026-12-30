/**
 * An update over the air reaches only the builds with the same native part. These things do not change
 * the native part, so editing them must not cut the installed apps off from updates.
 */
module.exports = {
  sourceSkips: ['GitIgnore', 'PackageJsonScriptsAll', 'ExpoConfigVersions', 'ExpoConfigExtraSection'],
};
