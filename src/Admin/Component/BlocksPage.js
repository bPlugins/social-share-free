import { __, sprintf } from "@wordpress/i18n";
import { Link } from "react-router-dom";

import { demoIcon, docsIcon } from "../utilsData/blockIcons";
import { freeBlock, proBlocks } from "../utilsData/blocks";

const BlockCard = ({ title, icon, demo, docs, children }) => (
  <div className="bssbBlockCard">
    <div className="bssbBlockCardIcon">{icon}</div>

    <p className="bssbBlockCardTitle">{title}</p>

    {demo && (
      <a
        href={demo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={sprintf(
          /* translators: %s: Block name. */
          __("%s: live demo (opens in a new tab)", "b-social-share"),
          title
        )}
      >
        {demoIcon}
      </a>
    )}

    {docs && (
      <a
        href={docs}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={sprintf(
          /* translators: %s: Block name. */
          __("%s: documentation (opens in a new tab)", "b-social-share"),
          title
        )}
      >
        {docsIcon}
      </a>
    )}

    {children}
  </div>
);

/**
 * Blocks page: this plugin's own block, then the blocks of the Pro version for information.
 *
 * The plugin has one block and it is always on, so its switch is shown on and disabled, and there
 * are no "Activate All" buttons and nothing to save. The Pro version is a separate plugin; its
 * blocks have no switch and no lock, so none of them reads as a locked feature of this plugin.
 */
const BlocksPage = () => (
  <>
    <section className="bssbBlocks">
      <div className="bssbBlocksHead">
        <h2>{__("All Blocks", "b-social-share")}</h2>
      </div>

      <div className="bssbBlocksGrid">
        <BlockCard {...freeBlock}>
          <span className="bssbBlockCardBadge">{__("Required", "b-social-share")}</span>

          <label className="bssbBlockCardSwitch">
            <input type="checkbox" checked disabled readOnly aria-label={freeBlock.title} />
            <span />
          </label>
        </BlockCard>
      </div>
    </section>

    <section className="bssbBlocks">
      <div className="bssbBlocksHead">
        <h2>{__("Blocks in Social Share Block Pro", "b-social-share")}</h2>
        <p>{__("Social Share Block Pro is a separate plugin. These blocks come with it and are not part of this plugin.", "b-social-share")}</p>
      </div>

      <div className="bssbBlocksGrid">
        {proBlocks.map((block) => (
          <BlockCard key={block.title} {...block} />
        ))}
      </div>

      <p className="bssbBlocksFoot">
        <Link to="/pricing">{__("See Pricing", "b-social-share")}</Link>
      </p>
    </section>
  </>
);
export default BlocksPage;
