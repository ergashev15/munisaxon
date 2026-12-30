const { AndroidConfig, withAndroidStyles } = require('expo/config-plugins');

/**
 * Phones with the three buttons at the bottom draw a grey strip behind them. The app's own colour reaches
 * the edge instead, with dark buttons on it, because the app is always light.
 */
module.exports = (config) => withAndroidStyles(config, (result) => {
  const items = { 'android:enforceNavigationBarContrast': ['false', '29'], 'android:windowLightNavigationBar': ['true', '27'] };
  for (const [name, [value, api]] of Object.entries(items)) {
    result.modResults = AndroidConfig.Styles.assignStylesValue(result.modResults, {
      add: true, parent: AndroidConfig.Styles.getAppThemeGroup(), name, value, targetApi: api,
    });
  }
  return result;
});
