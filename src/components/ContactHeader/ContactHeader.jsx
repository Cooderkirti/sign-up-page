import styles from "./ContactHeader.module.css";

const ContactHeader=()=>{
    return(
        <div className= {`${styles.contact_section}`} >
        <h1> CONTACT US</h1>

        
        <p>Technology evolves faster than human habits.
             While machines learn from data, people learn from experience. 
             Progress happens when curiosity meets discipline, 
             turning small experiments into meaningful solutions that
              shape everyday life in subtle but powerful ways.</p>
       </div>
    )
}
export default ContactHeader;
