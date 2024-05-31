import { motion } from "framer-motion";

const variants = {
  default: { width: 0 },
  active: { width: "calc(100% - 0.75rem)" },
};

interface TabButtonProps {
  active: boolean; // Indicates if the button is currently active
  selectTab: (tabName: string) => void; // Function to handle tab selection
  children: React.ReactNode; // Content displayed inside the button
}

const TabButton = ({ active, selectTab, children }: TabButtonProps) => {
  const buttonClasses = active ? "" : "text-[#ADB7BE]";

  // Solution 1: Wrapper Function (Recommended)
  const handleClick = () => selectTab("yourTabName"); // Replace with actual tab name

  return (
    <button onClick={handleClick}>
      <p className={`mr-3 font-semibold  ${buttonClasses}`}>
        {children}
      </p>
      <motion.div
        animate={active ? "active" : "default"}
        variants={variants}
        className="h-1 bg-primary-500 mt-2 mr-3"
      ></motion.div>
    </button>
  );

};

export default TabButton;
