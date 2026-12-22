import { socialShareIcon } from '../../utils/icons';

const docsURL = 'https://bblockswp.com/docs/social-share-block';
const demoURL = 'https://bblockswp.com/demo/social-share-all-demo/';

// The blocks this plugin registers, for the dashboard's block manager (bpl-tools
// Admin/Blocks/Free). The free plugin has one block, and it is required, so it is
// listed without an off switch. The Pro blocks are not listed: the free block
// manager has no Pro badge, so they would look like blocks this plugin has.
// The `name` value must match how blocks are keyed in the disabled-blocks option.
export default [
	{
		name: 'social-share',
		title: 'Social Share',
		icon: socialShareIcon,
		demo: demoURL,
		docs: docsURL,
		required: true,
		status: 'published',
	},
];
