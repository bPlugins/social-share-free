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

// Delete custom post type posts correctly using wp_delete_post loop to trigger hooks and cleanup relations.
$bssb_posts = get_posts( [
	'post_type'        => 'social_share_cpt',
	'post_status'      => 'any',
	'numberposts'      => -1,
	'fields'           => 'ids',
] );

if ( ! empty( $bssb_posts ) ) {
	foreach ( $bssb_posts as $bssb_post_id ) {
		// Cached shortcode output of this layout (BSSB_Plugin::bssb_shortcode_handler).
		delete_transient( 'bssb_shortcode_' . $bssb_post_id );
		wp_delete_post( $bssb_post_id, true );
	}
}

/*
 * Freemius Lite keeps one shared option for every bPlugins plugin that bundles it,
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
