import Button from "../Button/Button";
import styles from "./ContactForm.module.css";
import { MdDisplaySettings, MdMessage } from "react-icons/md";
import { PiPhoneCallFill } from "react-icons/pi";
import { MdEmail } from "react-icons/md";
import { useState } from "react";

const ContactForm = ({addNewComment}) => {
    // const [name, setName]= useState("Anshu");
    // const [email, setEmail]= useState("kirti@gmail.com");
    // const [text, setText]= useState("hi how are you");

    let[formData, setFormData]= useState({
        name:"",
        email:"",
        text:"",
    })
       let handleInputChange= (event)=>{
         let fieldName= event.target.name;
         let newValue= event.target.value;
          
        setFormData((currData)=>{
        currData[fieldName]= newValue;
        return{...currData};

       
        });
    };
   
    const handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData);
        addNewComment(formData);
    
        
      setFormData({
        name:"",
        email:"",
        text:"",
      })


    // setName(event.target[0].value);
    // setEmail(event.target[1].value);
    // setText(event.target[2].value);
   };

    return (
        <section className={styles.container}>
            <div className={styles.Contact_form} >
                <div className={styles.top_btn}>
                    <Button text="VIA SUPPORT CHART" icon={<MdMessage fontSize="24px" />} />
                    <Button text="VIA CALL" icon={<PiPhoneCallFill fontSize="24px" />} />
                </div>
                <Button
                    isOutline={true}
                    text="VIA EMAIL FORM"
                    icon={<MdEmail fontSize="24px" />}
                />
                <form onSubmit={handleSubmit}>
                    <div className={styles.form_control}>

                        <label htmlFor="name">Name</label>
                        <input
                         type="text"
                          name="name" 
                          value= {formData.name}
                          onChange={ handleInputChange}/>
                    </div>

                    <div className={styles.form_control}>
                        <label htmlFor="email">Email</label>
                        <input 
                         type="email" 
                         name="email" 
                         value= {formData.email}
                         onChange={handleInputChange}/>
                    </div>

                    <div className={styles.form_control}>
                        <label htmlFor="text">Text</label>
                        <textarea 
                        name="text"
                         rows="8"
                         value= {formData.text}
                         onChange={ handleInputChange}/>
                    </div>
                    <div style={
                        {display: "flex",
                        justifyContent:"center"
                        }
                    } >
                        <Button text="submit Button"/>

                    </div>
                    
                </form>
            </div>

            <div className={styles.Contact_image} >
                <img src="./images/form-removebg-preview.png" alt="contact-image"  
                   ></img>
            </div>
        </section>
    )
};

export default ContactForm;