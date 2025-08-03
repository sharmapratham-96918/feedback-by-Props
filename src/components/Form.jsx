import React, { useEffect, useState } from "react";
 
const Form = ({addFeedback , edit ,updateFeedback}) => {
   

   const [rating , setRating] = useState(1)
   const [review , setReview] = useState("")
   
    const handelSubmit = (e) =>{
        e.preventDefault();
        if (!edit.isEdit) {
          addFeedback(rating, review);
        } else {
          updateFeedback({ id: edit.feedback.id, rating, review });
        }
        setRating(1);
        setReview("");
       }
   
   useEffect(() =>{
    if (edit.isEdit) {
        setRating(edit.feedback?.rating);
        setReview(edit.feedback?.review);
      }
     },[edit])
    return(
        <form onSubmit={(e)=>handelSubmit(e)}>
        <select onChange={e => setRating(e.target.value)} 
        value={rating}
        className="form-select">
            <option defaultValue={"#"}>Please Select Rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
        </select>
        <textarea onChange={e => setReview(e.target.value)} 
        value={review}
        placeholder="Enter your review" className="form-control my-2 p-2"
        required
        ></textarea>
        <button className="btn btn-success w-100">Submit Review</button>
    </form>


    )
}
export default Form