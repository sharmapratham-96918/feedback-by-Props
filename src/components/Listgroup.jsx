import React from "react";
import Listitem from "./Listitem";

const Listgroup = ({feedbacks , removeFeedback ,editFeedback}) => {

    if (feedbacks.length === 0) {
        return (
          <h1 className="my-5 text-center text-secondary">No Feedbacks Yet.</h1>
        );
      }
    

    return(
        <ul className="list-group my-3">
        {
            feedbacks.map((feedback) => (
                <Listitem key={feedback.id} feedback={feedback} removeFeedback={removeFeedback} editFeedback={editFeedback} />
            ))
        }
    </ul>

    )
}
export default Listgroup 