import React, { useState } from 'react'

function Friend() {
    const[name,setName]=useState("");
    const[mobile,setMobile]=useState("");
    const[email,setEmail]=useState("");
    const[friends,setFriends]=useState([]);
    const[nameerror,setNameerror]=useState("");
    const[emailerror,setEmailerror]=useState("");
    const[mobileerror,setMobileerror]=useState("");

    function addFriend(e){
     e.preventDefault();

     if(name.trim()==""){
       setNameerror("Please fill the name");
       return;
     }
     if(mobile!=/^[0-9]+$/){
      setMobileerror("Please fill 10 digit mobile no");
       return;
     }
     if(email!=/^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/){
     setEmailerror("Please fill the correct email");
       return;
    }
    setNameerror("")
    setMobileerror("")
    setEmailerror("")
     friends.push({"name":name,"mobile":mobile,"email":email});
     setFriends([...friends])
     setName("")
     setMobile("")
     setEmail("")
  }
  return (
    <>
      <h1 className='text-center'>Friends List</h1>
      <div className='row'>
        <div className='col-lg-6'>
            <label>Name</label>
            <input type="text" className='form-control' value={name} onChange={(e)=>{setName(e.target.value);}}/>
        </div>
         {nameerror && (
                <h6 style={{ color: "red" }}>
                    {nameerror}
                </h6>
            )} 
         <div className='col-lg-6'>
            <label>Mobile No</label>   
            <input type="number" className="form-control" value={mobile} onChange={(e)=>{setMobile(e.target.value);}}/>
        </div>
        {mobileerror && (
                <h6 style={{ color: "red" }}>
                    {mobileerror}
                </h6>
            )}
      </div>
      <div className='row'>
        <div className='col-lg-12'>
          <label>Email</label>
          <input type='text' className='form-control' value={email} onChange={(e)=>{setEmail(e.target.value);}}/>
        </div>
         {emailerror && (
                <h6 style={{ color: "red" }}>
                    {emailerror}
                </h6>
            )}
      </div>
      <div className='row'>
        <div className='col-lg-6'>
       <button onClick={(e)=>{addFriend(e);}} className='btn btn-primary mt-3'>Add Friend</button>
      </div>
      </div>
      <div className='row'>
        <div className='col-lg-12'>
            <table className='table table-bordered table-striped mt-3'>
                <thead>
                    <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Mobile No</th>
                    <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    friends.map((friend,index)=>{
                        return(
                             <tr key={index}>
                               <td>{index+1}</td>
                               <td>{friend.name}</td>
                               <td>{friend.mobile}</td>
                               <td>{friend.email}</td>
                             </tr>
                        )
                    })  
                }  
                </tbody>
            </table>
            friend count:{friends.length}
        </div>
      </div>
    </>
  )
}

export default Friend
