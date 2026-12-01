import {  useParams } from "react-router-dom";
import EachCountry from "../components/EachCountry";
import { useCountries } from "../context/CountryContext";

const CountryDetails = () => {
  const { countryName } = useParams<{ countryName: string }>();
  const { allCountries } = useCountries();
  const findCountry = allCountries.find((country) => {
    return country.name === countryName;
  });


if(!findCountry){
  return <p className="text-color px-4 md:px-20 py-12.5">Country not found</p>;
}

  return (
    <div>
      <EachCountry details={findCountry} />
    </div>
  );
};

export default CountryDetails;
