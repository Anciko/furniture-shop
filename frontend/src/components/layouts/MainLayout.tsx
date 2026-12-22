import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function MainLayout() {
  return (
    <>
      <Header />
      <div className="pt-16 section-container ">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default MainLayout;
