import { useCountries } from "../context/CountryContext";
import { Link } from "react-router-dom";

const Countries = () => {
  const { filteredCountries } = useCountries();

  if (filteredCountries.length === 0) {
    return <p className="mx-auto py-12.5 text-red-600">No Countries Found</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 xl:gap-15 py-8 md:py-12.5 bg-body">
      {filteredCountries.map((each) => {
        return (
          <Link
            to={`/details/${each.name}`}
            key={each.name}
            className="bg-element w-full max-w-66 mx-auto sm:max-w-none"
          >
            <img
              src={each.flags.png}
              alt=""
              className="w-full h-45.75 object-cover rounded-t-md"
            />
            <div className="text-color px-4.25 pt-6.25 pb-8.25 flex flex-col gap-3.25 items-start">
              <h2 className="text-[18px] font-semibold">{each.name} </h2>
              <div className="text-[14px] ">
                <p>Population: {each.population.toLocaleString()} </p>
                <p>Region: {each.region} </p>
                <p>Capital: {each.capital} </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Countries;
