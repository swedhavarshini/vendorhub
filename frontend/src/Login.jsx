import React, { useState } from 'react';
import './Login.css';

export default function Login({ onLogin }) {

  const [userRole, setUserRole] = useState('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {

e.preventDefault();

if (!email || !password) {
  setError('Please fill in all fields');
  return;
}

/* SHOPKEEPER */

if(userRole==="shopkeeper"){

const res = await fetch(
"http://localhost:5000/api/shops/login",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

});

const data = await res.json();

if(!res.ok){

setError(
data.message || "Invalid credentials"
);

return;

}

if(!data.approved){

setError(
"Waiting for admin approval"
);

return;

}

onLogin(data);

return;

}

/* ADMIN */

if(userRole==="admin"){

if(
email==="admin@vendorhub.com" &&
password==="demo123"
){

onLogin({

role:"admin",
name:"Admin"

});

}
else{

setError(
"Invalid admin credentials"
);

}

return;

}

/* CUSTOMER */

if(userRole==="customer"){

onLogin({

role:"customer",
name:"Customer"

});

}
};

  const handleRoleChange = (role) => {
    setUserRole(role);
    setError('');
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <div className="login-header">
          <h1>VendorHub</h1>
          <p>Marketplace Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <div className="role-selector">

            <label>Login As:</label>

            <div className="role-buttons">

              <button
                type="button"
                className={`role-btn ${userRole==='admin' ? 'active' : ''}`}
                onClick={()=>handleRoleChange('admin')}
              >
                👤 Admin
              </button>

              <button
                type="button"
                className={`role-btn ${userRole==='shopkeeper' ? 'active' : ''}`}
                onClick={()=>handleRoleChange('shopkeeper')}
              >
                🏪 Shopkeeper
              </button>

              <button
                type="button"
                className={`role-btn ${userRole==='customer' ? 'active' : ''}`}
                onClick={()=>handleRoleChange('customer')}
              >
                🛒 Customer
              </button>

            </div>

          </div>

          <div className="form-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              type="email"
              id="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Enter your email"
            />

          </div>

          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              type="password"
              id="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Enter your password"
            />

          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button type="submit" className="login-btn">
            Sign In
          </button>

          <div className="demo-info">
            <p>Demo Credentials:</p>
            <small>Email: admin@vendorhub.com | Pass: demo123</small>
            <small>Email: shopkeeper@vendorhub.com | Pass: demo123</small>
            <small>Email: customer@vendorhub.com | Pass: demo123</small>
          </div>

        </form>

      </div>

    </div>
  );
}