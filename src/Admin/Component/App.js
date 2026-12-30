import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// PricingBase and FeatureCompareBase take the plan data from the plugin
// (productInfo), so the dashboard makes no request to the bPlugins API. Our
// Plugins uses the list bundled in bpl-tools, so it makes no request either.
import PricingBase from "../../../../bpl-tools/Admin/Pricing/Base";
import FeatureCompareBase from "../../../../bpl-tools/Admin/FeatureCompare/Base";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";

import BlocksPage from "./BlocksPage";
import Demos from "./Demos";
import Layout from "./Layout";
import Welcome from "./Welcome";
import { demoInfo, pricingInfo, productInfo, welcomeInfo } from '../utilsData/data';


const App = (props) => {
  const { adminUrl } = props;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route path="welcome" element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route path="blocks" element={<BlocksPage />} />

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
