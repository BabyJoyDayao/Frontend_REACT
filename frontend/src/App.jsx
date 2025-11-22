import { useState } from "react";
import Header from "./components/Header.jsx";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users,setUsers] = useState([]);
  
  const handleSubmit = (e) =>{
    e.preventDefault();

    const user = {name, email, password};
    // console.log(user);

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');
    console.log(user);
  }

  // const changeName = () =>{
  //   setName('Juan')

  // const[name, isname] = useState('');
  // const[email, isemail] = useState('');
  // const[password, ispassword] = useState('');
  

  return (
    <>
      <div className=" bg-fuchsia-300/90 border-l-[6px] border-fuchsia-700 rounded-3xl p-8 mb-10 text-justify shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-transform duration-300">
        <h2 className="font-[Poppins,sans-serif] text-[1.8rem]  mt-8 mb-3 ;"> Objectives </h2>
        <h1 className="font-[Poppins,sans-serif] text-[1.8rem]  mt-8 mb-3  absolute top-4 right-4">Tested</h1>
        <Header name = {"Email"}/>
      </div>

      
      <form 
        onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-2 w-1/2 item-start bg-fuchsia-300/90 border-l-[6px] border-fuchsia-700 rounded-3xl p-8 mb-10 text-justify shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-transform duration-300">
          <div className=" bg-emerald-300/90 w-60 border-2-[3px] border-emerald-400 rounded-2xl p-4 mb-2 text-justify shadow-[0_2px_6px_rgba(0,0,0,0.5)] transition-transform duration-100"
          >
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name: 
            </label>
            <input 
              type= "text" 
              name="name"
              className="border-2 w-full h-8 border-2 border-black rounded px-2"
              onChange={(e) => setName(e.target.value)}
            />
            <h3 className="">{name}</h3>
          </div>

          <div className=" bg-emerald-300/90 w-60 border-2-[3px] border-emerald-400 rounded-2xl p-4 mb-2 text-justify shadow-[0_2px_6px_rgba(0,0,0,0.5)] transition-transform duration-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email: 
            </label>
            <input 
              type= "text" 
              name="email"
              className="border-2 w-full h-8 border-2 border-black rounded px-2 "
              onChange={(e) => setEmail(e.target.value)}
            />
            <h3 className="">{email}</h3>
          </div>

        
          <div className=" bg-emerald-300/90 w-60 border-2-[3px] border-emerald-400 rounded-2xl p-4 mb-2 text-justify shadow-[0_2px_6px_rgba(0,0,0,0.5)] transition-transform duration-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password: 
            </label>
            <input 
              type= "text" 
              name="password"
              className="border-2 w-full h-8 border-2 border-black rounded px-2"
              onChange={(e) => setPassword(e.target.value)}
            />
            <h3>{password}</h3>
          </div>

          <button type= "submit" className="bg-amber-400"> Save</button>
        
      </form>

      <form className="">

      </form>
    </> 

    // <UserCards users= {users}/>
  )
}

export default App
