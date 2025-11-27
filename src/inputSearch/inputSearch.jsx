import { useRef, useEffect, useState } from "react";
import { getWeatherByName } from "../api/api";
import "./inputSearch.css"

export function Search({setCities}) {
    const [city, setCity] = useState(null);
    const input = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        const messageContainer = document.getElementById('message-container');
        if(typeof city === 'string') {
            messageContainer.innerText = 'Loading...';
            getWeatherByName(city, controller.signal)
                .then(data => setCities(cities => {
                    messageContainer.innerText = '';
                    const cityExists = cities.find(c => c.id === data.id);
                    if (cityExists){
                        return cities.filter(c => c.id === data.id ? data : c);
                    } else {
                        return [...cities, data];
                    }
                }))
                .catch(error => messageContainer.innerText = error.message);
        }
        return () => controller.abort();
      }, [city]);

    const searchButtonHandler = () => {
        setCity(input.current.value);
    };

    return (
        <>
            <div className="search">
                <input type="text" ref={input} placeholder="Введите название города..." className="search__input"/>
                <button className="search__button" onClick={searchButtonHandler}>Добавить</button>
            </div>
            <div id="message-container" className="message-container">

            </div>
        </>
    );
}