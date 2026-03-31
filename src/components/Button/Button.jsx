import styles from "./Button.module.css";
const Button=(props)=>{
    const{isOutline, icon, text}=props;
        return(
        <button className={props.isOutline ?
         styles.outline_Btn
        :styles.primaryBtn
          }>
            {props.icon}
            {props.text}
        </button>
    )
};
export default Button;