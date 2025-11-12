import React, {useState} from 'react';
import AuthLayout from '../../components/layouts/AuthLayout'
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../components/inputs/input';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from '../../components/inputs/ProfilePhotoSelector';

const Signup= () => {
  const [profilePic, setProfilePic] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSignUp = async (e) => {};


  return (
    <AuthLayout>
      <div className='lg:w-[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center'>
      <h3 className='text-xl font-semibold text-black'>Create an account</h3>
      <p className='text-xs text-slate-700 mt-[5px] m-6'>Join us today by entering your details below.
      </p>


      <form onSubmit={handleSignUp}>

        <ProfilePhotoSelector image = {profilePic} setImage={setProfilePic} />

        <div className="grid grid-col-1 md:grid-cols-2 gap-4">
            <Input
          value={name}
          label= "Full Name"
          placeholder = "John Doe"
          onChange = {({target}) => setName(target.value)}
          type = "text"/>


          <Input
          value={email}
          label= "Email"
          placeholder = "johndoe@eaxmple.com"
          onChange = {({target}) => setEmail(target.value)}
          type = "text"/>


          <div className='col-span-2'>
          <Input
          value={password}
          label= "Password"
          placeholder = "Min 8 characters"
          onChange = {({target}) => setPassword(target.value)}
          type = "password"/>
          </div>
        </div>
      </form>
      </div>
    </AuthLayout>
  )
}

export default Signup