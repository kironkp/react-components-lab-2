import './WeatherForecast.css'

function WeatherForecast(props) {

    console.log(props)
    return (
        <div className="weather">
            <h2>{props.forecast.day}</h2>
            <img src={props.forecast.img} alt={props.forecast.imgAlt} />
            <p><span>conditions: {props.forecast.conditions} </span></p>
            <p><span>time: </span>{props.forecast.time}</p>
        </div>

    )

};


// in react things start with a capital letter

export default WeatherForecast
