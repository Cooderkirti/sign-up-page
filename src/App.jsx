import Navigation from "./components/Navigation/Navigation.jsx";
import "./App.css";
import ContactHeader from "./components/ContactHeader/ContactHeader.jsx";
import ContactForm from "./components/ContactForm/ContactForm.jsx";
import Comment from "./components/comment/Comment.jsx";
function App(){
    return(
       <div>
        <Navigation/>
       <main className="main_container">
        <ContactHeader/>
        {/* <ContactForm /> */}
        <Comment  />

       </main>

       </div>
    )
}

export default App;