export default function Resorts()
{
    const rating = 4.8;
    
    return(<div>
        
        <img src="src\assets\images\1.jpg" alt="" width="200px" ></img>
        <h3 id="hotelName">Indonesia</h3>
        <p>Gilli Air Hotel</p>
        
        {rating > 4.0 ? (<p style={{ color:"green" }}>{rating} ★</p>) : (<p style={{ color:"red" }}>{rating} ★</p>)}
        
        <p>$589/night</p>
    </div>
    );
};

