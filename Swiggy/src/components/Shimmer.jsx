import "./Shimmer.css"

function Shimmer(){
    const cards=[]

    for(let i=1;i<=8;i++){
        cards.push(
        <div className="Shimmer-card" key={i}>
            <div className="Shimmer-image"></div>
            <div className="Shimmer-line Shimmer-line-long"></div>
            <div className="Shimmer-line Shimmer-line-short"></div>
            <div className="Shimmer-line Shimmer-line-medium"></div>
        </div>
        );
    }
    return <div className="Restaurant-grid">{cards}</div>;
}

export default Shimmer;