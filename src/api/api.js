const NAME_URL = 'https://geocoding-api.open-meteo.com/v1/search?name=';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast?latitude=';

const weather_code = {
    0: 'ястно', 
    1: 'облачно с прояснениями', 
    2: 'облачно', 
    3: 'сильная облачность', 
    45: 'туман', 
    48: 'частина тумана', 
    51: 'дождь', 
    53: 'дождь: легкий', 
    55: 'дождь: сильный', 
    56: 'холодный дождь: легкий', 
    57: 'холодный дождь: сильный', 
    61: 'лёгкий дождь', 
    63: 'средний дождь', 
    65: 'высоко интенивный дождь', 
    66: 'снегопад: легкий', 
    67: 'высоко интенсивный снегопад', 
    71: 'снегопад: легкий', 
    73: 'снегопад: умеренный', 
    75: 'снегопад: сильная интенсивность', 
    77: 'дождь со снегом', 
    80: 'дождевые дожди: легкие',
    81: 'дождевые осадки: умеренные', 
    82: 'дождевые осадки: сильные', 
    85: 'снежные дожди незначительные', 
    86: 'снежные дожди тяжелые', 
    95: 'гроза: легкая или умеренная', 
    96: 'гроза с небольшим градом', 
    99: 'гроза с сильным градом'
}

async function getCoordinatesByName(name, signal) {
    try{
        const response = await fetch(`${NAME_URL}${name}&count=1&language=ru&format=json`, {signal});
        if(!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        if(!data.hasOwnProperty('results'))
            throw new Error(`HTTP error! status: has no results`);
        return {
            id: data.results[0].id, 
            name: data.results[0].name,
            latitude: data.results[0].latitude,
            longitude: data.results[0].longitude
        };
    } catch (error) {
        console.error(error);
        throw error;
    }
}

async function getWeatherByCoordinates(latitude, longitude, signal) {
    try{
        const response = await fetch(`${WEATHER_URL}${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`, {signal});
        if(!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log(data);
        return {temperature: data.current.temperature_2m, weather: weather_code[data.current.weather_code]};
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getWeatherByName(name, signal) {
    try{
        const coordinates = await getCoordinatesByName(name, signal);
        const weather = await getWeatherByCoordinates(coordinates?.latitude, coordinates?.longitude, signal);
        return {...coordinates, ...weather}; 
    } catch(e) {
        console.error(e);
        throw e;
    }
}

export async function updateAllWeather(coordinates, signal) {
    try{
        const response = await fetch(
            `${WEATHER_URL}${coordinates.latitudes}&longitude=${coordinates.longitudes}&current=temperature_2m`, 
                {signal}
            );
        if(!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        if(Array.isArray(data))
            return data.map(item => item.current.temperature_2m);
        else
            return [data.current.temperature_2m];
    } catch(e) {
       console.error(e);
       throw e;
    }
}