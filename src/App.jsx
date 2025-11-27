import { useEffect, useState } from 'react';
import './App.css'
import { CartHolder } from './cardHolder/cardHolder'
import {Search} from './inputSearch/inputSearch'
import { getWeatherByName, updateAllWeather } from './api/api';

function App() {
  const [cities, setCities] = useState([]);

  return (
    <main className="main">
     <header>
        <h1>Прогноз погоды</h1>
        <h4>Добавляйте города и отслеживайте текущую погоду</h4>
     </header>
     <Search setCities={setCities} />
     <CartHolder cities={cities} setCities={setCities}/>
    </main>
  )
}

export default App
