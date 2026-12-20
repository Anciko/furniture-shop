import { Outlet } from "react-router";
import Header from "../Header";

function MainLayout() {
  return (
    <>
      <div className="flex flex-col ">
        <Header />
        <Outlet />
      </div>
    </>
  );
}

export default MainLayout;
