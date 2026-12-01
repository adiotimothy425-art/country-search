import { Link } from "react-router-dom";
import DarkMode from "./DarkMode";

 export const NavBar = () => {
  return (
    <div className="bg-element flex justify-between items-center px-4 py-6 md:px-20 md:py-8 text-color shadow-md">
      <Link
        to="/"
        className="font-semibold text-[14px] md:text-[22px] decoration-none cursor-pointer"
      >
        Where in the world?
      </Link>
      <DarkMode />
    </div>
  );
};
