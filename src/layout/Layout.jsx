import Footer from "@/shared/footer/Footer";
import Navbar1 from "@/shared/navbar/Navbar1";
import Navbar2 from "@/shared/navbar/Navbar2";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Navbar1 />
      <Navbar2 />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
