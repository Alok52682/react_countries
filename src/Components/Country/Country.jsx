import { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries }) => {
    const [Visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!Visited);
        handleVisitedCountries(country)
    }

    return (
        <div className={`country ${Visited && 'visited'}`}>
            <img className='img' src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4>Name: {country.name.common} </h4>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? 'Major Country' : 'Small country'}</p>
            <button onClick={handleVisited}>{Visited ? 'Visited' : 'Not Visited'}</button>
        </div>
    );
};

export default Country;