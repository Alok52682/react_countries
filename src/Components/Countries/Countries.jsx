import { use } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {

    const countriesContent = use(countriesPromise)
    const countries = countriesContent.countries
    return (
        <div>
            <h1>In The country : {countries.length}</h1>
            {
                countries?.map(country => <Country key={country.ccn3.ccn3} country={country} />)
            }
        </div>
    );
};

export default Countries;