import { use, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCountries] = useState([])

    const handleVisitedCountries = (country) => {
        const newV = [...visitedCountries, country]
        setVisitedCountries(newV)
    }

    // console.log(visitedCountries)

    const countriesContent = use(countriesPromise)
    const countries = countriesContent.countries
    return (
        <div>
            <h1>In The country : {countries.length}</h1>
            <h3>Number of Countries Visited: {visitedCountries.length} </h3>
            <div className="countries">
                {
                    countries?.map(country => <Country
                        key={country.ccn3.ccn3}
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}
                    />)
                }
            </div>
        </div>
    );
};

export default Countries;