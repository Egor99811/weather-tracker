import "./cityCard.css"
import logo from "../../assets/deleteButton.png"

export function CityCard({city, setCities}) {
    const deleteCity = () => {
        setCities(cities => cities.filter(c => c.id !== city.id));
    }

    return (
        <div key={city.id} className="city-card">
            <header className="city-card__header">
                <div>{city.name}</div>
                <button className="delete-button">
                    <img src={logo} alt="delete" onClick={deleteCity}/>
                </button>
            </header>
            <div className="city-card__content">
                <div>{city.weather}</div>
                <div>{city.temperature}</div>
            </div>
        </div>
    );
} 