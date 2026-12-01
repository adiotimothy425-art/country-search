import { createContext, useContext, useState, type ReactNode } from "react";
import type { Country } from "../types";
import AllCountries from "../data.json";
interface ProviderProps {
  children: ReactNode;
}

interface CountryContextValue {
  allCountries: Country[];
  filteredCountries: Country[];
  filterBySearch: (value: string) => void;
  filterByRegion: (value: string) => void;
  resetFilters: () => void;
}

const CountryContext = createContext<CountryContextValue | undefined>(
  undefined,
);

export const CountryProvider = ({ children }: ProviderProps) => {
  const [allCountries] = useState<Country[]>(AllCountries as Country[]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>(
    AllCountries as Country[],
  );
  //FUNCTION TO FILTER BY SEARCH
  const filterBySearch = (search: string) => {
    const searchedCountry = allCountries.filter((country) => {
      return country.name.toLowerCase().includes(search);
    });
    setFilteredCountries(searchedCountry);
  };

  //FUNCTION TO FILTER BY REGION
  const filterByRegion = (region: string) => {
    const selectedRegion = allCountries.filter((countries) => {
      return countries.region === region;
    });
    setFilteredCountries(selectedRegion);
  };
  const resetFilters = () => {
    setFilteredCountries(allCountries);
  };

  return (
    <CountryContext.Provider
      value={{
        allCountries,
        filterByRegion,
        filterBySearch,
        filteredCountries,
        resetFilters,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
};
export const useCountries = () => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error("useCountries must be inside a CountryProvider");
  }
  return context;
};
