import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { useCountries } from "../context/CountryContext";

const DEFAULT_LABEL = "Filter By Region";

const DropDown = () => {
  const { filterByRegion } = useCountries();
  const [click, setClick] = useState<boolean>(false);
  const [selected, setSelected] = useState<string>("Filter By Region");
  const regions: string[] = [
    "Africa",
    "Americas",
    "Asia",
    "Europe",
    "Ocencia",
    "...",
  ];
  const handleSelect = (region: string) => {
    const isReset = region === "...";

    setSelected(isReset ? DEFAULT_LABEL : region);
    filterByRegion(isReset ? "" : region); //""= show all countries
    setClick(false)
  };
  return (
    <div className="text-color rounded-md relative">
      <div
        onClick={() => setClick(!click)}
        className="bg-element flex w-50 items-center justify-between py-3 shadow-sm px-5 cursor-pointer rounded-md"
      >
        <p>{selected}</p>
        <IoIosArrowDown
          className={`transform ${click ? "rotate-0" : "rotate-180"} transition-transform ease-in-out duration-500`}
        />
      </div>

      {click && (
        <div className="bg-element font-light py-3 shadow-sm cursor-pointer flex flex-col gap-2 text-sm px-5 w-50 rounded-md absolute z-10 mt-1">
          {regions.map((region) => {
            return (
              <p
                key={region}
                onClick={() => {
                  handleSelect(region);
                }}
              >
                {region}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DropDown;
