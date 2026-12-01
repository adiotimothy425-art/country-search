import { FaArrowLeftLong } from "react-icons/fa6";
import type { Country } from "../types";
import { useNavigate } from "react-router-dom";
import { useCountries } from "../context/CountryContext";
interface EachCountryProp {
  details: Country;
}

const EachCountry = ({ details }: EachCountryProp) => {
  const navigate = useNavigate();
  const{resetFilters}=useCountries()
  const handleBack=()=>{
    resetFilters()
    navigate("/")
  }
  const currencies = details?.currencies
    ? details.currencies[0].name
    : "No Currency";

  const border = details.borders
    ? details.borders.map((b) => {
        return (
          <p key={b} className="px-6 py-2 shadow-md bg-element ">
            {b}
          </p>
        );
      })
    : "No Border Counteries";

  return (
    <div className="px-4 pb-16 md:px-20 md:pb-59 text-color">
      <div
        className="flex items-center w-30 justify-between shadow-md px-6 py-2 rounded-md cursor-pointer my-8 md:my-17.5 bg-element"
        onClick={handleBack}
      >
        <FaArrowLeftLong />
        <p className="text-[16px]">Back</p>
      </div>
      {/*============================ */}
      <div className="w-full flex flex-col items-start gap-10 mt-10 xl:flex-row xl:items-center xl:gap-37.5 xl:mt-16">
        <img
          src={details.flags.svg}
          alt=""
          className="w-full max-w-137.5 h-auto xl:w-137.5 xl:h-91.5 object-cover"
        />
        ,
        <div className="flex flex-col w-full justify-between ">
          <h2 className="font-extrabold text-[24px] mb-4">{details.name}</h2>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between w-full">
            <div className="flex flex-col items-start gap-2.5 text-[16px]">
              <p>Native name:{details.nativeName} </p>
              <p>Population:{details.population.toLocaleString()} </p>
              <p>Region:{details.region} </p>
              <p>Sub-region:{details.subregion} </p>
              <p>Capital:{details.capital} </p>
            </div>

            <div className="flex flex-col items-start gap-2.5 text-[16px]">
              <p>Top Level Domain:{details.topLevelDomain.join(", ")} </p>
              <p>Currencies:{currencies} </p>
              <p>
                Languages:
                {details.languages?.map((l) => l.name).join(", ")}
              </p>
            </div>
          </div>
          {/*================================== */}

          <div className="flex flex-col items-start gap-4 text-[16px] mt-8 md:flex-row md:items-center md:mt-5">
            <p>Border Countries:</p>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 items-center">
              {border}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EachCountry;
