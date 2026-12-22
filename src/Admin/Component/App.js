import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// The free variants (bpl-tools 2.1.0 and 3.1.0): no plan flag, Pro ad panel,
// Pro badge or Pro modal in this bundle (WordPress.org guideline 5).
import Welcome from "../../../../bpl-tools/Admin/Welcome/Free";
import BlocksFree from "../../../../bpl-tools/Admin/Blocks/Free";
import Demos from "../../../../bpl-tools/Admin/Demos";
// PricingBase and FeatureCompareBase take the plan data from the plugin
// (productInfo), so the dashboard makes no request to the bPlugins API. Our
// Plugins uses the list bundled in bpl-tools, so it makes no request either.
import PricingBase from "../../../../bpl-tools/Admin/Pricing/Base";
import FeatureCompareBase from "../../../../bpl-tools/Admin/FeatureCompare/Base";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";

import Layout from "./Layout";
import { demoInfo, pricingInfo, productInfo, welcomeInfo } from '../utilsData/data';
import blocks from '../utilsData/blocks';
import useBlocksSettings from '../utilsData/useBlocksSettings';


const App = (props) => {
  const { adminUrl, action, nonce } = props;

  const { data, internalStatus, saveToBackend } = useBlocksSettings(action, nonce);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route path="welcome" element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route
            path="blocks"
            element={
              <BlocksFree
                disabledBlocks={data}
                onChange={saveToBackend}
                allBlocks={blocks}
                status={internalStatus}
              />
            }
          />

          <Route
            path="demos"
            element={<Demos {...props} demoInfo={demoInfo} />}
          />

          <Route
            path="pricing"
            element={
              <PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={productInfo} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompareBase plans={["free", "pro"]} {...props} product={productInfo} />}
          />

          <Route path="our-plugins" element={<OurPlugins {...props} />} />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;
