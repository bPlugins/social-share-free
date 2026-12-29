<?php
/**
 * Plugin Name: Social Share Block – Social Sharing Buttons for Posts and Pages
 * Plugin URI: https://bplugins.com/products/b-social-share
 * Description: Share your website/website-page link to social networks and mobile messengers
 * Version: 2.5.2
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: b-social-share
 * Domain Path: /languages
 * Requires at least: 6.5
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) {
    exit;
}
 
/**
 * Whether another copy of this plugin (normally Pro) runs on this site.
 *
 * The active plugin list is checked as well as bssb_fs(), so the result does not
 * depend on which plugin WordPress loads first. A closure, because a second copy
 * of this file must not declare the same function name again.
 *
 * @return bool
 */
$bssb_other_copy_is_active = static function () {
    if (function_exists('bssb_fs')) {
        return true;
    }

    $active = (array) get_option('active_plugins', []);

    if (is_multisite()) {
        $active = array_merge($active, array_keys((array) get_site_option('active_sitewide_plugins', [])));
    }

    $self = plugin_basename(__FILE__);

    foreach ($active as $plugin) {
        // Pro is in b-social-share-pro/, or in b-social-share/ on some sites.
        if (
            is_string($plugin)
            && $plugin !== $self
            && preg_match('#^b-social-share(-pro)?/#', $plugin)
            && file_exists(WP_PLUGIN_DIR . '/' . $plugin)
        ) {
            return true;
        }
    }

    return false;
};

$bssb_load = !$bssb_other_copy_is_active();
unset($bssb_other_copy_is_active);

/*
 * While Pro is active this plugin loads nothing: Pro has the same block, shortcode and
 * layouts. It takes over again when Pro is deactivated.
 */
if ($bssb_load) {
    define('BSSB_PLUGIN_VERSION', '2.5.2');
    define('BSSB_DIR_PATH', plugin_dir_path(__FILE__));
    define('BSSB_DIR_URL', plugin_dir_url(__FILE__));
    define('BSSB_PLUGIN_BASENAME', plugin_basename(__FILE__));

    /**
     * Lets Pro be activated while this plugin is active.
     *
     * Pro's main file starts with
     *   if (function_exists('bssb_fs')) { bssb_fs()->set_basename(true, __FILE__); } else { ...load Pro... }
     * so in the request that activates Pro, bssb_fs() is what stops Pro from loading the
     * same constants and classes a second time. From the next request on, only Pro loads.
     * This is not an SDK: it stores nothing and sends nothing. The function name cannot
     * change, because Pro copies already installed look for exactly this name.
     */
    class BSSB_Pro_Handoff
    {
        /**
         * Called by Pro. Intentionally does nothing.
         *
         * @param bool   $is_premium Unused; passed by Pro.
         * @param string $file       Unused; Pro's main plugin file.
         * @return void
         */
        public function set_basename($is_premium, $file) // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- Signature Pro calls.
        {
        }
    }

    function bssb_fs()
    {
        static $bssb_handoff = null;

        if (null === $bssb_handoff) {
            $bssb_handoff = new BSSB_Pro_Handoff();
        }

        return $bssb_handoff;
    }

    require_once BSSB_DIR_PATH . 'inc/class-bss-css-sanitizer.php';
    require_once BSSB_DIR_PATH . 'inc/class-bss-rest-layouts-controller.php';
    require_once BSSB_DIR_PATH . 'inc/class_bssPlugin.php';

    function bssb_activate()
    {
        BSSB_Plugin::bssb_social_share_block_post_type();
        flush_rewrite_rules();
    }

    function bssb_deactivate()
    {
        flush_rewrite_rules();
    }

    register_activation_hook(__FILE__, 'bssb_activate');
    register_deactivation_hook(__FILE__, 'bssb_deactivate');

    new BSSB_Plugin();
}
unset($bssb_load);
