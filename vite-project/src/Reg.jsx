import axios from "axios"
import { userStarte } from "react"
function Reg()
{
    const[data,setdata]=useState(
        {
            username:"",
            email:"",
            password:""
        }
    )
    const changeName=(e)=>
    {
        setdata({...data,[e.target.name]:e.target.value})
    }
    const submit=async()=>
    {
        try
        {
            const res = await axios.post(
                "https://cabsystemsms-1.onrender.com/register",
                data
            )
                alert(res.data)
        
        }
        catch(xyz)
        {
            alert(xyz.respose?.data || "Error")
        }
    }
    return(
        <>
            <h1>iam App</h1>
             <input onchange={changeName} name="username" placeholder="enter usrname"/>
             <input onchange={changeName} name="email" placeholder="enter email"/>
             <input onchange={changeName} name="password" placeholder="enter password"/>
             <buttom onClick={submit}>register</buttom>

        </>
    )
}
export default Reg