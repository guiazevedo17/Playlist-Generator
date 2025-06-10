import Button from "../Button";
import "./UserMenuDropdown.css";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const dropdownVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

const UserMenuDropdown = ({ onLogoutClick }) => {
  return (
     <motion.div
      className="dropdown-container"
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Button className="dropdown-item" onClick={onLogoutClick}>
        Sair <img src="src/assets/logout.svg" alt="Ícone de sair" />
      </Button>
    </motion.div>
  );
};

export default UserMenuDropdown;
