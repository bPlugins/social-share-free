import { __ } from "@wordpress/i18n";

import "../../../../bpl-tools/Admin/Welcome/style.scss";

import Overview from "../../../../bpl-tools/Admin/Welcome/Overview/Base";
import GettingStarted from "../../../../bpl-tools/Admin/Welcome/GettingStarted";
import Changelog from "../../../../bpl-tools/Admin/Welcome/Changelog";
import Info from "../../../../bpl-tools/Admin/Welcome/Info";
import { arrowRightIcon } from "../../../../bpl-tools/Admin/utils/icons";

/**
 * Welcome page: the shared bpl-tools parts in the layout of bpl-tools/Admin/Welcome/Free.
 *
 * Free puts a crown on the "Upgrade to Pro" link; here it is a plain arrow.
 */
const Welcome = (props) => {
  const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
  const hasTabs = gettingStarted?.tabs?.length > 0;

  return (
    <div className="bPlDashboardWelcome">
      <div className={`heroRow ${hasTabs ? "" : "singleCol"}`}>
        <Overview
          {...props}
          planBadge={<span className="planBadge isFree">{__("Free Plan", "b-social-share")}</span>}
          upgradeLink={
            <a className="ghostBtn" href="#pricing">
              {__("Upgrade to Pro", "b-social-share")}
              {arrowRightIcon}
            </a>
          }
        />

        {hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
      </div>

      <div className="contentRow">
        <Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

        <Info {...props} />
      </div>
    </div>
  );
};
export default Welcome;
