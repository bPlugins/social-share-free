<?php
if (!defined('ABSPATH')) exit;
$bssb_id = wp_unique_id('bssbSocialShare-');
$bssb_socials = is_array($attributes['socials'] ?? null) ? $attributes['socials'] : [];
$bssb_has_fa_icon = false;
if (is_array($bssb_socials)) {
	foreach ($bssb_socials as $bssb_social) {
		if (!empty($bssb_social['icon']['class'])) {
			$bssb_has_fa_icon = true;
			break;
		}
	}
}

if ($bssb_has_fa_icon) {
	wp_enqueue_style('bssb-font-awesome');
}

$bssb_frontend_keys = [
	'align',
	'socials',
	'alignment',
	'theme',
	'background',
	'size',
	'gap',
	'padding',
	'margin',
	'border',
	'shadow',
	'direction'
];
$bssb_allowed_attributes = array_intersect_key( $attributes, array_flip( $bssb_frontend_keys ) );

// Validate every style value before it reaches the front-end <style> element (CSS injection fix).
if ( class_exists( 'BSSB_CSS_Sanitizer' ) ) {
	$bssb_allowed_attributes = BSSB_CSS_Sanitizer::attributes( $bssb_allowed_attributes );
}

// Names screen readers announce. Networks not listed here copy the page link (see view.js).
$bssb_network_names = [
	'facebook'      => 'Facebook',
	'twitter'       => 'Twitter',
	'linkedin'      => 'LinkedIn',
	'pinterest'     => 'Pinterest',
	'blogger'       => 'Blogger',
	'wordpress'     => 'WordPress',
	'tumblr'        => 'Tumblr',
	'reddit'        => 'Reddit',
	'livejournal'   => 'LiveJournal',
	'evernote'      => 'Evernote',
	'flipboard'     => 'Flipboard',
	'mix'           => 'Mix',
	'buffer'        => 'Buffer',
	'instapaper'    => 'Instapaper',
	'meneame'       => 'Meneame',
	'weibo'         => 'Weibo',
	'xing'          => 'Xing',
	'vkontakte'     => 'VK',
	'odnoklassniki' => 'Odnoklassniki',
	'moimir'        => 'My World@Mail.Ru',
	'liveinternet'  => 'LiveInternet',
	'sms'           => 'SMS',
	'telegram'      => 'Telegram',
	'viber'         => 'Viber',
	'whatsapp'      => 'WhatsApp',
	'line'          => 'LINE',
];
?>

<div <?php echo get_block_wrapper_attributes(); ?> id="<?php echo esc_attr( $bssb_id ); ?>" data-attributes="<?php echo esc_attr( wp_json_encode( $bssb_allowed_attributes ) ); ?>">
	<div class="bssbStyle"></div>

	<ul class="bssbSocialShare" role="group" aria-label="<?php esc_attr_e( 'Share this page', 'b-social-share' ); ?>">
		<?php 
		$bssb_allowed_networks = [
			'facebook', 'twitter', 'linkedin', 'pinterest', 'blogger', 'wordpress', 'copy',
			'tumblr', 'reddit', 'digg', 'livejournal', 'evernote', 'flipboard', 'mix',
			'pocket', 'buffer', 'instapaper', 'meneame', 'baidu', 'weibo', 'xing', 'renren',
			'vkontakte', 'odnoklassniki', 'moimir', 'surfingbird', 'liveinternet',
			'sms', 'skype', 'telegram', 'viber', 'whatsapp', 'wechat', 'line'
		];
		foreach ($bssb_socials as $bssb_index => $bssb_social) {

			$bssb_network = $bssb_social['network'] ?? '';
			if (!in_array($bssb_network, $bssb_allowed_networks, true)) {
				continue;
			}
			$bssb_isUpIcon = $bssb_social['isUpIcon'] ?? false;
			$bssb_upIcon = $bssb_social['upIcon'] ?? [];
			$bssb_icon = $bssb_social['icon'] ?? [];

			$bssb_upIconUrl = $bssb_upIcon['url'] ?? '';
			$bssb_upIconAlt = $bssb_upIcon['alt'] ?? '';
			$bssb_iconClass = $bssb_icon['class'] ?? '';

			// classes
			$bssb_li_classes = [
				'bssb-icon',
				'bssb-icon-' . $bssb_index,
				// Names without a prefix, kept for custom CSS written before 2.5.2.
				'icon',
				'icon-' . $bssb_index,
			];

			if ( 'wechat' === $bssb_network ) {
				$bssb_label = __( 'Copy link for WeChat', 'b-social-share' );
			} elseif ( isset( $bssb_network_names[ $bssb_network ] ) ) {
				/* translators: %s: Social network name, for example Facebook. */
				$bssb_label = sprintf( __( 'Share on %s', 'b-social-share' ), $bssb_network_names[ $bssb_network ] );
			} else {
				$bssb_label = __( 'Copy link', 'b-social-share' );
			}

			?>

			<li class="<?php echo esc_attr(implode(' ', $bssb_li_classes)); ?>" data-social="<?php echo esc_attr($bssb_network); ?>" role="button" tabindex="0" aria-label="<?php echo esc_attr( $bssb_label ); ?>" <?php if ($bssb_network === 'copy'): ?> data-copy="true" title="<?php echo esc_attr( $bssb_label ); ?>" <?php endif; ?>>
				<?php if ( $bssb_isUpIcon && $bssb_upIconUrl ) : ?>
					<img src="<?php echo esc_url( $bssb_upIconUrl ); ?>" alt="<?php echo esc_attr( $bssb_upIconAlt ); ?>" />
				<?php elseif ( $bssb_iconClass ) : ?>
					<i class="<?php echo esc_attr( $bssb_iconClass ); ?>" aria-hidden="true"></i>
				<?php endif; ?>

			</li>

		<?php } ?>

	</ul>
</div>