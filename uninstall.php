<?php
/**
 * Uninstall Cleanup
 *
 * @package BSocialShare
 */

// If uninstall not called from WordPress, exit.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

/*
 * The Pro version keeps its layouts in the same post type. While Pro, or another copy of
 * this plugin, is still installed (active or not), keep everything: the layouts and their
 * shortcodes belong to that copy now. When in doubt, keep.
 */
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}

foreach ( get_plugins() as $bssb_plugin_file => $bssb_plugin_data ) {
	// This copy is known by its own folder: in a bulk delete WP_UNINSTALL_PLUGIN keeps the
	// first plugin's name. A copy deleted a moment ago can still be in the list.
	if ( basename( __DIR__ ) === dirname( $bssb_plugin_file ) || ! file_exists( WP_PLUGIN_DIR . '/' . $bssb_plugin_file ) ) {
		continue;
	}

	// Pro up to 2.3.0 has the text domain social-share.
	if (
		0 === strpos( $bssb_plugin_file, 'b-social-share' )
		|| in_array( $bssb_plugin_data['TextDomain'] ?? '', array( 'b-social-share', 'b-social-share-pro', 'social-share' ), true )
	) {
		return;
	}
}

// Delete custom post type posts correctly using wp_delete_post loop to trigger hooks and cleanup relations.
// Every status is named, because 'any' leaves out trashed layouts.
$bssb_posts = get_posts( [
	'post_type'        => 'social_share_cpt',
	'post_status'      => array_keys( get_post_stati() ),
	'numberposts'      => -1,
	'fields'           => 'ids',
] );

if ( ! empty( $bssb_posts ) ) {
	foreach ( $bssb_posts as $bssb_post_id ) {
		// Shortcode output cached by versions before 2.5.2.
		delete_transient( 'bssb_shortcode_' . $bssb_post_id );
		wp_delete_post( $bssb_post_id, true );
	}
}

/*
 * Data left by older versions, which bundled the Freemius Lite SDK. The SDK keeps one
 * shared option for every bPlugins plugin that bundles it,
 * keyed by plugin slug. Remove only this plugin's entries, so the opt-in choices of
 * the other bPlugins plugins on the site stay as they are. The shared option and
 * the site's unique ID go only when no plugin is left in it.
 */
$bssb_slug     = 'b-social-share';
$bssb_accounts = get_option( 'fs_lite_accounts' );

if ( is_array( $bssb_accounts ) ) {
	foreach ( $bssb_accounts as $bssb_key => $bssb_entries ) {
		// 'users' is keyed by user ID and shared by every plugin.
		if ( 'users' !== $bssb_key && is_array( $bssb_entries ) && array_key_exists( $bssb_slug, $bssb_entries ) ) {
			unset( $bssb_accounts[ $bssb_key ][ $bssb_slug ] );
		}
	}

	if ( empty( $bssb_accounts['plugin_data'] ) && empty( $bssb_accounts['sites'] ) ) {
		delete_option( 'fs_lite_accounts' );
		delete_option( 'fs_lite_unique_id' );
	} else {
		update_option( 'fs_lite_accounts', $bssb_accounts, false );
	}
}

// Clean up plugin options
delete_option('b-social-share-opt_in');
delete_option('b-social-share-marketing-allowed');
delete_option('b-social-share-redirect');
delete_option('b-social-share_opt_in');
delete_option('b-social-share_marketing-allowed');
delete_option('b-social-share_redirect');

// Dismissal flag of the Black Friday 2026 sale banner (the banner is no longer shipped).
delete_metadata( 'user', 0, 'bss_promo_banner_dismissed_permanent', '', true );
