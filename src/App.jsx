import React, { useState }from "react"
import Navbar from "./components/Navbar"
import Listgroup from "./components/Listgroup"
import Form from "./components/Form"
import Average from "./components/Average"

const App = () => {

  const [feedbacks , setFeedbacks] = useState([])
  
  const [edit , setEdit] = useState({
    feedback : {},
    isEdit : false,
  })


  // add feedback
  
  const addFeedback = (rating , review ) =>{
    setFeedbacks([{id : crypto.randomUUID() , rating , review}, ...feedbacks])
  }
  
  // delet feedback

  const removeFeedback = (id) =>{
    setFeedbacks(
      feedbacks.filter((item => item.id !== id))
    )
  }
  
  // edit feedback

  const editFeedback = (oldFeedback) =>{
    setEdit({
      feedback :oldFeedback,
      isEdit : true,
    })
  }

  // update feedback
  
  const updateFeedback = (updatedFeedback) => {
    setFeedbacks(
      feedbacks.map((item) =>
        item.id === updatedFeedback.id ? updatedFeedback : item
      )
    );

    setEdit({ feedback: {}, isEdit: false });
  };

  
  return (
    <>
      <Navbar />
      <div className="p-5">
        <Form addFeedback={addFeedback} edit={edit} updateFeedback={updateFeedback}/>
        <Average feedbacks={feedbacks} />
        <Listgroup feedbacks={feedbacks} removeFeedback={removeFeedback} editFeedback={editFeedback}/>

      </div>
    </>

  )
}

export default App 