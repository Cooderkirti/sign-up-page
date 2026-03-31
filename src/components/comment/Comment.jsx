import { useState } from "react"
import styles from "./Comment.module.css";
import ContactForm from "../ContactForm/ContactForm";
const Comment=()=>{
     let[comments, setComments]=useState([
        {
            name:"soni",
            email:"soni@gmial.com",
            text:"i am cute",
        },
     ]);

       let addNewComment=(comment)=>{
      setComments((currComments)=>[...currComments, comment]);
     };
    return(
      <>
      <ContactForm addNewComment={addNewComment} />

      {comments.map((comment, idx)=>(
         <div className={styles.commentContainer} key={idx}>
         <h5>{comment.name}</h5>
         <br></br>
         <h5>{comment.email}</h5>
         <br></br>
         <h5>{comment.text}</h5>

         
       </div>
      ))}
       
       <hr></hr>
      
       </>
      
    )
}
export default Comment;