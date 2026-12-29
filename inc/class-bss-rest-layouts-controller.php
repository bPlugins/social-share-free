<?php
/**
 * REST controller of the saved layouts (/wp-json/bssb/v1/social_share_cpt).
 *
 * The post type is not public. Core's controller still lets anyone read published posts
 * of a type that is in the REST API, so reading asks for the right to edit posts here.
 * The block editor, the only user of this route, already needs that right.
 *
 * @package b-social-share
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class BSSB_REST_Layouts_Controller extends WP_REST_Posts_Controller {

	/**
	 * Whether the current user can list layouts.
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return true|WP_Error
	 */
	public function get_items_permissions_check( $request ) {
		if ( ! current_user_can( 'edit_posts' ) ) {
			return new WP_Error(
				'rest_forbidden',
				__( 'Sorry, you are not allowed to view these layouts.', 'b-social-share' ),
				array( 'status' => rest_authorization_required_code() )
			);
		}

		return parent::get_items_permissions_check( $request );
	}

	/**
	 * Whether the current user can read one layout.
	 *
	 * @param WP_Post $post Post object.
	 * @return bool
	 */
	public function check_read_permission( $post ) {
		return current_user_can( 'edit_posts' ) && parent::check_read_permission( $post );
	}
}
