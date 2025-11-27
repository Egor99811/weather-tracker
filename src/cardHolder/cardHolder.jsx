import "./cardHolder.css"
import { CityCard } from "./cityCard/cityCard";
import { updateAllWeather } from "../api/api";
import { useEffect } from "react";

export function CartHolder({cities, setCities}) {

    useEffect(() => {
        if(cities.length === 0) return;
        const controller = new AbortController();
        const interval = setInterval(() => handleReset(controller.signal), 300000);
        controller.signal.addEventListener('abort',() => { clearInterval(interval) })
        return () => controller.abort();
    }, [cities])

    const handleReset = (signal) => {
        let resetCities = [...cities];
        let latitudes = cities.map(city => city.latitude);
        let longitudes = cities.map(city => city.longitude);
        updateAllWeather({latitudes, longitudes}, signal)
            .then(data => setCities(cities => {
                for (let i = 0; i < data?.length; i++) {
                    resetCities[i].temperature = cities[i].temperature;
                }
                return resetCities;
            }));
    }

    return (
        <div className="cart-holder">
            <header className="cart-holder__header">
                <div>Отслеживается городов: {cities.length}</div>
                <button className="reset-button" onClick={() => handleReset(AbortSignal.timeout(3000))}>Обновить всё</button>
            </header>
            {cities.map(city => <CityCard key={city.id} city={city} setCities={setCities}/>)}
        </div>
    );
}