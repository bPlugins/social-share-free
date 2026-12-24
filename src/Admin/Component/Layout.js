import { __ } from "@wordpress/i18n";
import { Outlet, Link, useLocation } from "react-router-dom";

// The free header (bpl-tools 2.1.0): "Our Plugins" and "Upgrade Pro", no plan flag.
import Header from "../../../../bpl-tools/Admin/Header/Free";

// The free plugin has no licence to activate, so there is no Activation tab.
// Its one block is always on, so there is no Blocks tab either.
const navigation = [
  { name: __("Welcome", "b-social-share"), href: "/welcome" },
  { name: __("Demos", "b-social-share"), href: "/demos" },
  { name: __("Pricing", "b-social-share"), href: "/pricing" },
  { name: __("Feature Comparison", "b-social-share"), href: "/feature-comparison" },
];

const Layout = (props) => {
  const location = useLocation();

  return (
    <div className="bPlDashboard">
      <Header {...props}>
        <nav className="bPlDashboardNav">
          {navigation.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`navLink ${
                location.pathname === item.href ? "active" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </Header>

      <main className="bPlDashboardMain">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;
