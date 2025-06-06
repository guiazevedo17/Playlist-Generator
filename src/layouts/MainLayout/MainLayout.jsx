import { useState, useEffect } from "react";
import { useSession } from "../../hooks/useSession";
import { usePlaylist } from "../../hooks/usePlaylist";
import Header from "../Header";
import Sidebar from "../../components/Sidebar";
import { Outlet } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const headerVariants = {
  open: { marginLeft: "185px", transition: { type: "tween", duration: 0.3 } },
  closed: { marginLeft: "0px", transition: { type: "tween", duration: 0.3 } },
};
const mainVariants = {
  open: { marginLeft: "250px", transition: { type: "tween", duration: 0.3 } },
  closed: { marginLeft: "0px", transition: { type: "tween", duration: 0.3 } },
};

const MainLayout = () => {
  const { isAuthenticated } = useSession();
  const { shouldOpenSidebar } = usePlaylist();

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarState") === "true";
  });

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  useEffect(() => {
    if (localStorage.getItem("sidebarState")) {
      localStorage.setItem("sidebarState", String(isSidebarOpen));
    }
  }, [isSidebarOpen]);

  useEffect(() => {
    if (!isAuthenticated) {
      setIsSidebarOpen(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && shouldOpenSidebar) {
      setIsSidebarOpen(true);
      localStorage.setItem("sidebarState", "true");
    }
  }, [isAuthenticated, shouldOpenSidebar]);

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
