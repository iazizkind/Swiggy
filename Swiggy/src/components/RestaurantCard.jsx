import "./RestaurantCard.css";

function RestaurantCard({image,name,rating,time,cuisines,location}) {
  return (
    <div className="Card">
      <img className="Card-image" src={image} alt={name} />

      <div className="Card-info">
        <h3 className="Card-name">{name}</h3>
        <p className="Card-rating">★ {rating} • {time}</p>
        <p className="Card-cuisines">{cuisines}</p>
        <p className="Card-area">{location}</p>
      </div>
    </div>
  );
}

export default RestaurantCard;