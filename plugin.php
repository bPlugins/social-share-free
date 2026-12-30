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
 
/*
 * Another copy of this plugin can be active in another folder: Pro, an older version, or a
 * second copy of this one. Wait until WordPress has read every plugin file, whatever the
 * order, and load only when no other copy did. It takes over again when that copy is
 * deactivated. Closures, because a second copy of this file must not declare the same
 * function name again.
 */
$bssb_load = static function () {
    if (defined('BSSB_DIR_PATH') || function_exists('bssb_fs')) {
        return;
    }

    define('BSSB_PLUGIN_VERSION', '2.5.2');
    define('BSSB_DIR_PATH', plugin_dir_path(__FILE__));
    define('BSSB_DIR_URL', plugin_dir_url(__FILE__));
    define('BSSB_PLUGIN_BASENAME', plugin_basename(__FILE__));

    require_once BSSB_DIR_PATH . 'inc/pro-handoff.php';
    require_once BSSB_DIR_PATH . 'inc/class-bss-css-sanitizer.php';
    require_once BSSB_DIR_PATH . 'inc/class-bss-rest-layouts-controller.php';
    require_once BSSB_DIR_PATH . 'inc/class_bssPlugin.php';

    new BSSB_Plugin();
};

if (did_action('plugins_loaded')) {
    $bssb_load(); // The request that activates this plugin.
} else {
    add_action('plugins_loaded', $bssb_load, 1); // Before the priority 10 that BSSB_Plugin uses.
}
unset($bssb_load);

register_activation_hook(__FILE__, static function () {
    if (is_callable(['BSSB_Plugin', 'bssb_social_share_block_post_type'])) {
        BSSB_Plugin::bssb_social_share_block_post_type();
    }
    flush_rewrite_rules();
});

register_deactivation_hook(__FILE__, static function () {
    flush_rewrite_rules();
});
