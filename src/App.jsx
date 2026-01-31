import { useState } from "react"

const App = () => {
  const [isSignedUp,setIsSignedUp] = useState(false)
  const [isLoggedIn,setIsLoggedIn] = useState(false)

  const [signUpData,setSignUpData] = useState({
    name:"",
    email: "",
    password:""

  }) 

  const [loginData,setLoginData] = useState({
    email:"",
    password:""
  })

  const handleSignUpChnage = (e) => {
    setSignUpData({
      ...signUpData,
      [e.target.name]:e.target.value
    })
  }
  const handleLoginChnage = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]:e.target.value
    })
  }

  const handleSignUp = (e) => {
       e.preventDefault()
       setIsSignedUp(true)
  }
  
  const handleLogin = (e) => {
    e.preventDefault()

    if(loginData.email === signUpData.email && loginData.password === signUpData.password){
      setIsLoggedIn(true)
    } else{
     
      alert("invalid credentials")
    }
  }

const [userName,setUserName] = useState(false)
const [role,setRole] = useState("")
const [text,setText] = useState("")
const [isTyping,setIsTyping] = useState(false)
const [submittedText,setSubmittedText] = useState("")

const handleChange = (e) => {

setText(e.target.value)
setIsTyping(true)
}

const handleSubmitted = (e) => {
  e.preventDefault()
  setSubmittedText(text)
  setIsTyping(false)
  setText("")

}

  return(
    <div>
      {!isSignedUp && (
        <form
        onSubmit={handleSignUp}
        style={{display:"flex", flexDirection:"column",gap:"10px"}}>
          <h2>sign up</h2>
          <input 
          type="text"
          name="name"
          required
          placeholder="enter name"
          onChange={handleSignUpChnage}
          style={{width:"250px",height:"40px"}}
          />
          <input 
          type="email"
          name="name"
          required
          placeholder="enter email"
          onChange={handleSignUpChnage}
           style={{width:"250px",height:"40px"}}
          />
          <input 
          type="password"
          name="name"
          required
          placeholder="enter password"
          onChange={handleSignUpChnage}
           style={{width:"250px",height:"40px"}}
          />

          <button    
          type="submit"
          style={{width:"250px",height:"40px",color:"white",background:"blue",cursor:"pointer"}}>Sign up</button>
        </form>

      )}

      {isSignedUp && !isLoggedIn &&(
           <form
        onSubmit={handleLogin}
        style={{display:"flex", flexDirection:"column",gap:"10px"}}>
          <h2>Log in</h2>
     
          <input 
          type="email"
          name="name"
          required
          placeholder="enter email"
          onChange={handleLoginChnage}
           style={{width:"250px",height:"40px"}}
          />
          <input 
          type="password"
          name="name"
          required
          placeholder="enter password"
          onChange={handleLoginChnage}
           style={{width:"250px",height:"40px"}}
          />

          <button   
          type="submit"
          style={{width:"250px",height:"40px",color:"white",background:"blue",cursor:"pointer"}}>Sign up</button>
        </form>
      )}

      {isLoggedIn &&(
        <div>
          <h2 style={{textAlign:"center"}}>Tasks</h2>
          <button onClick={() => setUserName(!userName)}>{userName ? "hide" : "show" }</button>
          <div style={{width:"100%",height:"100px",backgroundColor:"purple"}}>
             {userName && <h1 style={{textAlign:"center",fontSize:"70px"}}>Hello!</h1>}
            </div>
          
            <h2 style={{textAlign:"center"}}>Task2</h2>
              <div >
               <div style={{display:"flex",gap:"10px"}}>
                 <button onClick={() => setRole("user")}>user</button>
                <button onClick={() => setRole("Admin")}>Admin</button>
                <button onClick={() => setRole("Guest")}>Guest</button>
               </div>
              
              {role &&(
                <div style={{width:"100%",height:"100px",backgroundColor:"grey"}} >
                  <h1 style={{textAlign:"center",fontSize:"50px"}}>welcome {role}</h1>
                </div>
              )}
             
              </div>
                    <h2 style={{textAlign:"center"}}>Task3</h2>
                <div style={{width:"100%",height:"100px",backgroundColor:"yellow"}} >
         <form onSubmit={handleSubmitted}>
                   <input 
                  type="text"
                
                    placeholder="type"
                     value={text}
                  onChange={handleChange}
          style={{width:"250px",height:"40px",background:"none"}}
          />
         
           <button type="submit">Submit</button>
         </form>
           
              {isTyping && <h5>Typing.....</h5>}

              {submittedText && <h2>you typed :{submittedText}</h2>}
            
          
                  </div>        
        </div>

  
      )}
    </div>
  )
}


export default App