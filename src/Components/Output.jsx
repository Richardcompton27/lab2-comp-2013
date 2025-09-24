export default function Resorts(props)
{
    
    
    return(<div id="individualResort">
        
        <img src={props.image} alt="" width="200px" ></img>
        <h3 id="hotelName">Indonesia</h3>
        <p>Gilli Air Hotel</p>
        
        {props.Newrating > 4.0 ? (<p style={{ color:"green" }}>{props.Newrating} ★</p>) : (<p style={{ color:"red" }}>{props.Newrating} ★</p>)}
        <p>{props.price}</p>
    </div>
    );
};

