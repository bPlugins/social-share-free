import { __ } from '@wordpress/i18n';

import { socialShareIcon } from '../../utils/icons';
import { aiShareIcon, clickToChatIcon, clickToShareIcon, floatingBarIcon, followButtonsIcon, highlightShareIcon, qrCodeIcon, revealIcon, shareCardIcon, shareCountIcon, shareModalIcon } from './blockIcons';

/** The one block this plugin registers. It is always on. */
export const freeBlock = {
	title: __('Social Share', 'b-social-share'),
	icon: socialShareIcon,
	demo: 'https://bblockswp.com/demo/social-share-default/',
	docs: 'https://bblockswp.com/docs/social-share-block'
};

/**
 * The blocks of the Pro version, a separate plugin. This plugin does not contain or register them,
 * so the dashboard lists them as information only: no switch and no lock.
 */
export const proBlocks = [
	{ title: __('Share Count Total', 'b-social-share'), icon: shareCountIcon, demo: 'https://bblockswp.com/demo/social-share-share-count-total/' },
	{ title: __('Floating Share Bar', 'b-social-share'), icon: floatingBarIcon, demo: 'https://bblockswp.com/demo/social-share-floating-share-bar/' },
	{ title: __('Click to Share', 'b-social-share'), icon: clickToShareIcon, demo: 'https://bblockswp.com/demo/social-share-click-to-share/' },
	{ title: __('Share Modal Trigger', 'b-social-share'), icon: shareModalIcon, demo: 'https://bblockswp.com/demo/social-share-share-modal-trigger/' },
	{ title: __('Highlight to Share', 'b-social-share'), icon: highlightShareIcon, demo: 'https://bblockswp.com/demo/social-share-highlight-to-share/' },
	{ title: __('Follow Buttons', 'b-social-share'), icon: followButtonsIcon, demo: 'https://bblockswp.com/demo/social-share-follow-buttons/' },
	{ title: __('Share Card', 'b-social-share'), icon: shareCardIcon, demo: 'https://bblockswp.com/demo/social-share-share-card/' },
	{ title: __('Share Locker', 'b-social-share'), icon: revealIcon, demo: 'https://bblockswp.com/demo/social-share-share-locker/' },
	{ title: __('Click to Chat', 'b-social-share'), icon: clickToChatIcon, demo: 'https://bblockswp.com/demo/social-share-click-to-chat/' },
	{ title: __('QR Code Share', 'b-social-share'), icon: qrCodeIcon, demo: 'https://bblockswp.com/demo/social-share-qr-code-share/' },
	// No demo page yet.
	{ title: __('AI Social Sharing', 'b-social-share'), icon: aiShareIcon }
];
