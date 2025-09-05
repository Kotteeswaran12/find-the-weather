import { useState, useEffect } from 'react'
import propTypes from 'prop-types'

import './App.css'
import searchicon from './assets/img/small search.png'
import rainyicon from './assets/img/rainy.png'
import windicon from './assets/img/wind (1).png'
import humiicon from './assets/img/humi (1).png'
import sunnyicon from './assets/img/sunny1.png'
import snowicon from './assets/img/aa.jpg'
import clearIcon from './assets/img/clear.png'
import PropTypes from 'prop-types'

const WeatherDetails = ({ icon, temp, lap, log, wind, humi, citey, contry }) => {
  return (
    <>
      <div className='temcontainer'>
        <img src={icon} alt="img" className='img' />
        <div className="temp">{temp}℃</div>
        <div className="region">{citey}</div>
        <div className="county">{contry}</div>
        <div className="cod">
          <div >
            <span className='lap'>Latitued</span>
            <span>{lap} </span>
          </div>
          <div>
            <span className='log'>Longitude</span>
            <span>{log}</span>
          </div>
        </div>
      </div>
      <div className="data-container">
        <div className="humi">
          <div className="element">
            <img src={humiicon} alt="humi" />
            <div className='data'>
              <div className='humi-percentage'>{humi}%</div>
              <div className='text'>Humidity</div>
            </div>
          </div>


        </div>
        <div className="element">
          <img src={windicon} alt="wind" />
          <div className='data'>
            <div className='wind-percentage'>{wind} km/h</div>
            <div className='text'>Wind Speed</div>
          </div>
        </div>
      </div>

    </>
  )
}
WeatherDetails.propTypes = {
  icon: PropTypes.string.isRequired,
  temp: PropTypes.number.isRequired,
  lap: PropTypes.number.isRequired,
  log: PropTypes.number.isRequired,
  wind: PropTypes.number.isRequired,
  humi: PropTypes.number.isRequired,
  citey: PropTypes.string.isRequired,
  contry: PropTypes.string.isRequired
}

function App() {
  var key = "b7b498f54987a87963ef55cec9a86ea9";
  const [text, setText] = useState("norway");

  //i
  const [icon, setIcon] = useState(clearIcon)

  const [temp, setTemp] = useState(0)
  const [lap, setLap] = useState(0)
  const [log, setLog] = useState(0)
  const [wind, setWind] = useState(0)
  const [humi, setHumi] = useState(0)
  const [citey, setCitey] = useState("")
  const [contry, setContry] = useState("")
  const [citeyNotFound, setCiteyNotFound] = useState(false)
  const [loading, setLoading] = useState(false)

  const weatherIconMaop = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": clearIcon,
    "02n": clearIcon,
    "03d": sunnyicon,
    "03n": sunnyicon,
    "04d": rainyicon,
    "04n": snowicon,
    "09d": rainyicon,
    "09n": rainyicon,
    "10d": rainyicon,
    "10n": rainyicon,
    "13d": snowicon,
    "13n": snowicon,
  }

  const search = async () => {
    setLoading(true)

    var url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${key}&units=Metric`
    try {
      let res = await fetch(url);
      let data = await res.json();
      console.log(data.main)
      if (data.cod == "404") {
        setCiteyNotFound(true);
        console.error("citey not found");
        setLoading(true);
        return;
      }


      setTemp(Math.floor(data.main.temp))
      setLap(data.coord.lat)
      setLog(data.coord.lon)
      setCitey(data.name)
      setWind(data.wind.speed)
      setHumi(data.main.humidity)
      setContry(data.sys.country)

      const WeatherIcon = data.weather[0].icon;
      setIcon(weatherIconMaop[WeatherIcon] || clearIcon);
      setCiteyNotFound(false)

    } catch (error) {
      console.error(error.message);

    } finally {
      setLoading(false);
    }


  }
  const handlecitey = (e) => {
    setText(e.target.value);

  }
  const handlekeydown = (e) => {
    if (e.key == "Enter") {
      search();

    }

  }
  useEffect(function () {
    search();
  }, []);

  return (
    <>
      <div className="container">
        <div className="searchbar">
          <input type="text" value={text} className='search' placeholder='Search-Cirty' onChange={handlecitey} onKeyDown={handlekeydown} />
          <div className="searchicon" onClick={search}>
            <img src={searchicon} alt="search" className='searchicon' />
          </div>

        </div>
        {!loading && !citeyNotFound && <WeatherDetails icon={icon} temp={temp} lap={lap} log={log} wind={wind} humi={humi} citey={citey} contry={contry} />}
        {loading && <div className="loading-message">Loading...</div>}
        {citeyNotFound && <div className="citeynotfound">Citey Not Found!..</div>}
        <p className='copyRight'>Designed by <b>Kotteeswaran</b></p>
      </div>

    </>
  )
}

export default App
