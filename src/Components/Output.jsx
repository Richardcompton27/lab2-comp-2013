export default function Resorts(props)
{
    const rating = 4.1;
    
    return(<div id="individualResort">
        
        <img src={props.image} alt="" width="200px" ></img>
        <h3 id="hotelName">Indonesia</h3>
        <p>Gilli Air Hotel</p>
        
        {rating > 4.0 ? (<p style={{ color:"green" }}>{rating} ★</p>) : (<p style={{ color:"red" }}>{rating} ★</p>)}
        <p>$589/night</p>
    </div>
    );
};

