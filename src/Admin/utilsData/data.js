const slug = "b-social-share";
import { __ } from '@wordpress/i18n';
import pluginIcon from '../assets/icon-128x128.png';
import { elementorTabIcon, gutenbergTabIcon, shortcodeTabIcon } from './icon';
import { dashboardThumbnail } from './thumbnailSvg';

export const dashboardInfo = (info) => {
    // Free build: no plan flag and no licence nonce (the free dashboard has no Activation tab).
    const { version, adminUrl = '' } = info;

    return {
        name: 'B Social Share',
        displayName: 'B Social Share - Social Sharing Buttons for Posts and Pages',
        description:
            __('B Social Share is a lightweight and easy-to-use WordPress plugin that allows visitors to share your website pages or posts across popular social networks and messaging platforms. It helps increase your content reach and engagement by making social sharing simple and accessible for users.', 'b-social-share'),
        slug,
        version,
        adminUrl,
        displayOurPlugins: true,
        media: {
            logo: pluginIcon,
            thumbnail: `data:image/svg+xml;utf8,${encodeURIComponent(dashboardThumbnail)}`,
            // proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
            // video: 'https://www.youtube.com/watch?v=milYZrqLJsE',
            // isYoutube: true
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            landing: `https://bplugins.com/products/${slug}/`,
            // docs: `https://bplugins.com/docs/${slug}/`,
            pricing: `https://bplugins.com/products/${slug}/pricing/`,
        },
        freemius: {
            product_id: 20173,
            plan_id: 33459,
        },
        startButton: {
            label: __('Start Now', 'b-social-share'),
            url: `${adminUrl}post-new.php?post_type=social_share_cpt`,
        },
    }
}

export const welcomeInfo = (adminUrl) => ({
    keywords: [__('Social Share', 'b-social-share'), __('Gutenberg Block', 'b-social-share'), __('Shortcode', 'b-social-share'), __('Sharing Icons', 'b-social-share')],
    keywordsLabel: __('Features', 'b-social-share'),

    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: __('Gutenberg', 'b-social-share'),
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Add the Social Share Block', 'b-social-share'),
                        body: __('Open the block editor on any page/post. Click <strong>+</strong> or type <strong>/Social Share</strong>.', 'b-social-share'),
                        link: { url: `${adminUrl}post-new.php`, label: __('Open Editor', 'b-social-share') }
                    },
                    { num: 2, title: __('Choose networks & theme', 'b-social-share'), body: __('Select social networks, messenger platforms, and choose a theme.', 'b-social-share') },
                    { num: 3, title: __('Customize style', 'b-social-share'), body: __('Configure alignment, size, gap, margins, borders and shadow.', 'b-social-share') },
                    { num: 4, title: __('Publish', 'b-social-share'), body: __('Hit Publish / Update to see the live sharing buttons on your site.', 'b-social-share') }
                ]
            },
            {
                key: 'shortcode',
                label: __('Shortcode', 'b-social-share'),
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create sharing config', 'b-social-share'),
                        body: __('Go to B Social Share CPT page and add a new sharing button configuration.', 'b-social-share'),
                        link: { url: `${adminUrl}post-new.php?post_type=social_share_cpt`, label: __('Create New', 'b-social-share') }
                    },
                    { num: 2, title: __('Copy shortcode', 'b-social-share'), body: __('Copy the shortcode generated for your layout (e.g., <code>[social-share id="123"]</code>) from the list table.', 'b-social-share'), link: { url: `${adminUrl}edit.php?post_type=social_share_cpt`, label: __('All Layouts', 'b-social-share') } },
                    { num: 3, title: __('Paste anywhere', 'b-social-share'), body: __('Paste the shortcode into any post, page, widget, or page builder.', 'b-social-share') }
                ]
            },
            {
                key: 'elementor',
                label: __('Elementor', 'b-social-share'),
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Copy Shortcode', 'b-social-share'),
                        body: __('Create and configure your social share, then copy the shortcode <code>[social-share id=POST_ID]</code> from the list.', 'b-social-share')
                    },
                    {
                        num: 2,
                        title: __('Open Elementor', 'b-social-share'),
                        body: __('Open any page or post with the Elementor Editor.', 'b-social-share')
                    },
                    {
                        num: 3,
                        title: __('Add Shortcode Widget', 'b-social-share'),
                        body: __('Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.', 'b-social-share')
                    },
                    {
                        num: 4,
                        title: __('Paste and Save', 'b-social-share'),
                        body: __('Paste your share shortcode into the widget settings and save the page.', 'b-social-share')
                    }
                ]
            }
        ]
    },

    changelogs: [
        {
            version: "2.5.2 - 23 Dec 26",
            type: "update",
            list: [
                "<strong>Update:</strong> Plan data and the plugin icon are bundled, so the dashboard makes no requests to the bPlugins or WordPress.org servers.",
                "<strong>Update:</strong> The Share Analytics, Auto Post and Share Display preview menus are gone. The Pro features are listed under Feature Comparison.",
                "<strong>Update:</strong> Fewer promotions in the block sidebar.",
                "<strong>Update:</strong> Removed the Freemius Lite SDK with its opt-in screen and usage tracking.",
                "<strong>Update:</strong> Immer 11.2.26 and React Router 7.18.8.",
                "<strong>Fix:</strong> Two shortcodes on one page no longer take each other's style.",
                "<strong>Fix:</strong> The WeChat button copies the page link instead of opening an error page.",
                "<strong>Fix:</strong> Digg, Pocket, Baidu, RenRen, Skype and Surfingbird are no longer offered, because their share pages have closed. Saved buttons copy the link.",
                "<strong>Fix:</strong> Deleting the free plugin keeps your layouts when the Pro version is installed, and leaves the data of other bPlugins plugins alone.",
                "<strong>Fix:</strong> No fatal error when the free and Pro versions are active together.",
                "<strong>Fix:</strong> The dashboard banner and the readme no longer mix up free and Pro features.",
                "<strong>Fix:</strong> Removed the dashboard's Blocks page. The plugin has one block, which is always on, and its buttons saved nothing.",
                "<strong>Fix:</strong> The share buttons work with the keyboard, and screen readers announce their names.",
                "<strong>Fix:</strong> The copy button shows 'Copy link' on hover instead of an empty black mark.",
                "<strong>Fix:</strong> The plugin's CSS classes and animations have their own prefix, so they do not mix with a theme or another plugin. The old icon classes stay for custom CSS.",
                "<strong>Fix:</strong> Visitor messages and dashboard texts can be translated.",
                "<strong>Security:</strong> Fixed a CSS injection issue (Contributor+) where the ID of a copied block element was written into the front-end stylesheet without escaping.",
                "<strong>Security:</strong> A saved block value can no longer add its own style settings, and an invalid icon value no longer stops the page (Contributor+).",
                "<strong>Security:</strong> Saved layouts are readable through the REST API only for users who can edit posts."
            ]
        },
        {
            version: "2.5.1 - 02 Dec 26",
            type: "update",
            list: [
                "<strong>New:</strong> Black Friday deal page under the Social Share menu (free version only, hidden automatically after the sale ends).",
                "<strong>Update:</strong> Black Friday sale extended to December 7, 2026 for the admin banner and the plugins-list link.",
                "<strong>Update:</strong> The sale banner and plugins-list link now open the in-dashboard deal page.",
                "<strong>Fix:</strong> Safer admin dashboard data loading, so empty or invalid data no longer breaks the dashboard.",
                "<strong>Security:</strong> Fixed a CSS injection issue (Author+) in the block's style values. Existing blocks keep their styles. Thanks to Yousef Shanableh for reporting it through WPScan."
            ]
        },
        {
            version: "2.5.0 - 18 Nov 26",
            type: "new",
            list: [
                "<strong>New:</strong> Share Analytics, Auto Post and Share Display menus with a preview of each Pro screen.",
                "<strong>Pro:</strong> AI Social Sharing block added to the Blocks list (Pro).",
                "<strong>New:</strong> Pro features panel in the block settings sidebar.",
                "<strong>Pro:</strong> Share Display – auto-insert share buttons, share popup and animated fly-ins from one screen.",
                "<strong>Pro:</strong> Auto Post – publish new posts to Facebook, LinkedIn, X, Threads, Pinterest, Telegram, Discord, Bluesky & Mastodon.",
                "<strong>Pro:</strong> Share Analytics – share trends, top networks and top shared content.",
                "<strong>Pro:</strong> AI Social Sharing – ChatGPT, Claude, Perplexity, Google AI, Grok & Mistral."
            ]
        },
        {
            version: "2.4.0 - 22 July 26",
            type: "new",
            list: [
                "<strong>Pro block:</strong> Added 10 brand-new Gutenberg blocks to expand social sharing options.",
                "<strong>Fix:</strong> Synchronized plugin version metadata across the main plugin header, block metadata, and readme.",
                "<strong>Update:</strong> Improved UI styling, security escaping, and overall code quality across all blocks."
            ]
        },
        {
            version: "2.2.3 - 14 July 26",
            type: "improve",
            list: [
                "<strong>Update:</strong> Improved Admin Dashboard.",
                "<strong>Fix:</strong> style and assets loading performance issue."
            ]
        },
        {
            version: "2.2.2 – 20 May 26",
            type: "fix",
            list: [
                "<strong>Fix:</strong> Removed all premium/trialware feature gating",
                "<strong>New:</strong> Added source code repository link in readme",
                "<strong>Fix:</strong> Corrected \"Requires at least\" version formatting to use major version numbers.",
                "<strong>Fix:</strong> Removed disallowed remote external script dependencies and loaded them locally.",
                "<strong>Update:</strong> Documented `goodshare.min.js` third-party JSONP external requests in the readme.",
                "<strong>Fix:</strong> Added proper output escaping to shortcode callback return values for better security.",
                "<strong>Fix:</strong> Added `ABSPATH` checks to prevent direct file access in executable PHP files."
            ]
        },
        {
            version: "2.2.0 – 29 Mar 26",
            type: "improve",
            list: [
                "<strong>Improvement:</strong> Improved block sidebar layout and user experience",
                "<strong>New:</strong> Added new styling customization options"
            ]
        },
        {
            version: "2.0.1 – 02 Mar 26",
            type: "new",
            list: [
                "<strong>New:</strong> Add New Dashboard."
            ]
        },
        {
            version: "2.0.0 – 5 Feb 26",
            type: "update",
            list: [
                "<strong>Update:</strong> Updated with new a lot features and major updates of the plugin."
            ]
        },
        {
            version: "1.0.6 – 4 Aug 24",
            type: "new",
            list: [
                "<strong>New:</strong> Add translate feature."
            ]
        },
        {
            version: "1.0.5",
            type: "new",
            list: [
                "<strong>New:</strong> Add translate feature."
            ]
        },
        {
            version: "1.0.4",
            type: "fix",
            list: [
                "<strong>Fix:</strong> Social Item Overflow fix."
            ]
        },
        {
            version: "1.0.3",
            type: "improve",
            list: [
                "<strong>Update:</strong> Reduce PHP Code",
                "<strong>Improvement:</strong> Performance improvement."
            ]
        },
        {
            version: "1.0.2",
            type: "update",
            list: [
                "<strong>Update:</strong> Reduce PHP Code."
            ]
        },
        {
            version: "1.0.1",
            type: "improve",
            list: [
                "<strong>Improvement:</strong> Performance improvement."
            ]
        },
        {
            version: "1.0.0",
            type: "new",
            list: [
                "<strong>New:</strong> Initial Release"
            ]
        }
    ],
    changelogsLimit: 5,
    changelogsReadMoreLabel: __('View More Changelogs', 'b-social-share')
});

// The plugins the Our Plugins page lists. Plugins closed on WordPress.org (Dec 2026: b-slider,
// advanced-post-block, html5-audio-player, b-blocks) are left out; add them again once they are back.
export const ourPluginSlugs = ['3d-viewer', 'html5-video-player', 'pdf-poster', 'advance-custom-html', 'document-emberdder', 'b-carousel-block', 'embed-lottie-player'];

export const demoInfo = {
    allInOneLabel: __('See All Demos', 'b-social-share'),
    allInOneLink: 'https://bblockswp.com/demo/social-share-all-demo/',
    demos: [
        {
            icon: '',
            title: 'Social Share Section',
            children: [
                {
                    title: "B Social Share - Default",
                    url: "https://bblockswp.com/demo/social-share-default/",
                },
                {
                    title: "B Social Share - Theme One",
                    url: "https://bblockswp.com/demo/social-share-theme-one/",
                },
                {
                    title: "B Social Share - Theme Two",
                    url: "https://bblockswp.com/demo/social-share-theme-two/",
                },
                {
                    title: "B Social Share - Theme Three",
                    url: "https://bblockswp.com/demo/social-share-theme-three/",
                },
                {
                    title: "B Social Share - Theme Four (Pro)",
                    url: "https://bblockswp.com/demo/social-share-theme-four/",
                },
                {
                    title: "B Social Share - Theme Five (Pro)",
                    url: "https://bblockswp.com/demo/social-share-theme-five/",
                }
            ]
        },
        {
            icon: '',
            title: 'Share Count Total (Pro)',
            url: 'https://bblockswp.com/demo/social-share-share-count-total/'
        },
        {
            icon: '',
            title: 'Floating Share Bar (Pro)',
            url: 'https://bblockswp.com/demo/social-share-floating-share-bar/'
        },
        {
            icon: '',
            title: 'Click to Share (Pro)',
            url: 'https://bblockswp.com/demo/social-share-click-to-share/'
        },
        {
            icon: '',
            title: 'Share Modal Trigger (Pro)',
            url: 'https://bblockswp.com/demo/social-share-share-modal-trigger/'
        },
        {
            icon: '',
            title: 'Highlight to Share (Pro)',
            url: 'https://bblockswp.com/demo/social-share-highlight-to-share/'
        },
        {
            icon: '',
            title: 'Follow Buttons (Pro)',
            url: 'https://bblockswp.com/demo/social-share-follow-buttons/'
        },
        {
            icon: '',
            title: 'Share Card (Pro)',
            url: 'https://bblockswp.com/demo/social-share-share-card/'
        },
        {
            icon: '',
            title: 'Share Locker (Pro)',
            url: 'https://bblockswp.com/demo/social-share-share-locker/'
        },
        {
            icon: '',
            title: 'Click to Chat (Pro)',
            url: 'https://bblockswp.com/demo/social-share-click-to-chat/'
        },
        {
            icon: '',
            title: 'QR Code Share (Pro)',
            url: 'https://bblockswp.com/demo/social-share-qr-code-share/'
        },
        {
            icon: '',
            title: 'All Social Share',
            url: 'https://bblockswp.com/demo/social-share-all-demo/'
        }
    ]
}

export const pricingInfo = {
    pluginId: 20173,
    planId: 33459,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: __('Buy Now ➜', 'b-social-share')
    },
    featured: {
        selected: 3, // choose from licenses item
    }
}


const freeFeatures = [
    { title: __('Popular Social Network Icons', 'b-social-share') },
    { title: __('Icon Size, Color & Background', 'b-social-share') },
    { title: __('Row or Column Layout Direction', 'b-social-share') },
    { title: __('ShortCode to use Social Share anywhere', 'b-social-share') },
    { title: __('Border & Shadow Styling', 'b-social-share') }
];

/**
 * Plan data for the Pricing and Feature Comparison pages, bundled so the dashboard
 * requests nothing from another server. A copy of the bPlugins product API entry for
 * product 20173 (22 Dec 2026) with only what the pages read. Refresh it when the plans or
 * prices change; the Freemius checkout always shows the real price.
 */
export const productInfo = {
    id: '20173',
    plans: [
        {
            id: '33458',
            name: 'free',
            title: 'Free',
            description: null,
            features: freeFeatures
        },
        {
            id: '33459',
            name: 'pro',
            title: 'Pro',
            description: null,
            pricing: [
                { licenses: 1, lifetime: 29 },
                { licenses: 3, lifetime: 69 },
                { licenses: null, lifetime: 199 }
            ],
            features: [
                ...freeFeatures,
                { title: __('Animated Icon Theme', 'b-social-share') },
                { title: __('Button with Text Theme', 'b-social-share') },
                { title: __('Hover Transform Animations', 'b-social-share') },
                { title: __('Relative, Absolute & Fixed Position', 'b-social-share') },
                { title: __('Show Social Network Labels', 'b-social-share') },
                { title: __('Click to Chat block – WhatsApp/Messenger/Telegram contact button', 'b-social-share') },
                { title: __('Share Locker block – lock content until visitors share the page', 'b-social-share') },
                { title: __('Share Card block – Open Graph preview card with native share', 'b-social-share') },
                { title: __('QR Code Share block – scannable QR to open on mobile', 'b-social-share') },
                { title: __('Highlight to Share block – select any text to share it', 'b-social-share') },
                { title: __('Floating Share Bar block – sticky scroll-following share bar', 'b-social-share') },
                { title: __('Click to Share block – tweetable / shareable highlighted quotes', 'b-social-share') },
                { title: __('Follow Buttons block – social profile follow/subscribe buttons', 'b-social-share') },
                { title: __('Share Count Total block – animated social-proof counter', 'b-social-share') },
                { title: __('Share Modal Trigger block – popup share with native & copy link', 'b-social-share') },
                { title: __('AI Social Sharing block – summarize or discuss a post in ChatGPT, Claude and other assistants', 'b-social-share') },
                { title: __('Share Display – add buttons across the site, in a popup or in a fly-in', 'b-social-share') },
                { title: __('Auto Post – publish new posts to your social accounts', 'b-social-share') },
                { title: __('Share Analytics – share trends, top networks and top content', 'b-social-share') }
            ]
        }
    ]
};
