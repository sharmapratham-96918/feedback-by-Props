import React from "react";

const Average = ({feedbacks}) =>{
    
    const averageRating = feedbacks.reduce((p,c)=> p+c.rating/feedbacks.length,0)
    
    return(
       <div className="my-2 d-flex items-center justify-content-between " >
        <p>Total Reviews :{feedbacks.length}</p>
        <p>Average Rating :{averageRating.toFixed(2)}</p>
       </div>
    )
}
 export default Average