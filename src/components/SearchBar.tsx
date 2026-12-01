import  React from "react";
import { IoMdSearch } from "react-icons/io";
import { useCountries } from "../context/CountryContext";


const SearchBar = () => {
const {filterBySearch}=useCountries()
  const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    filterBySearch(e.target.value.toLowerCase())
  }

  return (
    <div className="relative text-color w-full md:w-auto">
      <input
        type="text"
        placeholder="Search for a Country.."
        onChange={handleChange}
        className="py-3 ps-16 w-full md:w-112.5 rounded-md shadow-sm bg-element
        placeholder:text-[14px] border-none decoration-none"
      />
      <IoMdSearch className="absolute top-3.75 left-5 text-2xl" />
    </div>
  );
};

export default SearchBar;
