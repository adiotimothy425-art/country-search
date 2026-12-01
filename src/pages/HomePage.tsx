import Countries from "../components/Countries";
import DropDown from "../components/DropDown";
import SearchBar from "../components/SearchBar";


const HomePage = () => {
  return (
    <div className="px-4 py-6 md:px-10 lg:px-20 md:py-12 bg-body">
      <div className="flex flex-col items-start gap-10 md:flex-row md:justify-between md:items-center">
        <SearchBar />
        <DropDown />
      </div>
      <Countries />
    </div>
  );
};

export default HomePage;
