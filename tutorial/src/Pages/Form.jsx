import React from 'react'

import React ,{ useState } from 'react'

export default function Form(){
let [inputtype, setInputtype]= useState('password');
let [text, setText] = useState('Show Password');

  return (  
  <>
<label htmlFor="name"></label>
<input type="text" className='form-control' id='name' placeholder='Enter your name' />
<br /> <br />
<label htmlFor="email"></label>
<input type="text" className='form-control' id='email' placeholder='Enter your email' />
<br /> <br />
<label htmlFor="phone"></label> 
<input type="text" className='form-control' id='phone' placeholder='Enter your phone' />
<br /><br />
<label htmlFor="password"></label>
<input type={inputtype} className='form-control' id='password' placeholder='Enter your password' /><br /><br />
<button type=''></button>
<label htmlFor="message"></label>
<textarea type="text" className='form-control' id='message' placeholder='Enter your message' />
<br />
<button className='btn btn-primary mt-3'>Submit</button>

  </>  
  )
}
