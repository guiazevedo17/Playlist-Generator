import { useState } from "react";
import Header from "../Header";
import Sidebar from "../../components/Sidebar";
import { Outlet } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const headerVariants = {
  open: {
    marginLeft: "185px",
    transition: { type: "tween", duration: 0.3 },
  },
  closed: {
    marginLeft: "0px",
    transition: { type: "tween", duration: 0.3 },
  },
};

const mainVariants = {
  open: {
    marginLeft: "250px",
    transition: { type: "tween", duration: 0.3 },
  },
  closed: {
    marginLeft: "0px",
    transition: { type: "tween", duration: 0.3 },
  },
};

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <>
      <motion.div
        variants={headerVariants} 
        animate={isSidebarOpen ? "open" : "closed"}
      >
        <Header toggleSidebar={toggleSidebar} />
      </motion.div>
      <div className="page-content">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <motion.main
          variants={mainVariants}
          animate={isSidebarOpen ? "open" : "closed"}
        >
          <Outlet />
        </motion.main>
      </div>
    </>
  );
};

export default MainLayout;
