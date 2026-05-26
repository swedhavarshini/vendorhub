
import Login from './Login.jsx';
import VendorHubApp from './VendorHub_BuyerUI.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import SellerDashboard from './SellerDashboard.jsx';
import { useEffect, useState } from "react";
import axios from "axios";


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [products,setProducts] = useState([]);

useEffect(() => {

fetch("http://localhost:5000/api/products")

.then(res => res.json())

.then(data => {

setProducts(data);

})

.catch(err => console.log(err));

},[]);

useEffect(()=>{

const interval = setInterval(()=>{

fetch("http://localhost:5000/api/products")

.then(res=>res.json())

.then(data=>setProducts(data));

},3000);

return ()=>clearInterval(interval);

},[]);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // Render different dashboards based on user role
  if (user.role === 'admin') {
  return <AdminDashboard user={user} onLogout={handleLogout} />;
}
else if (user.role === 'shopkeeper') {
  return <SellerDashboard user={user} onLogout={handleLogout} />;
}
else {
  return (
  <VendorHubApp
    user={user}
    onLogout={handleLogout}
    products={products}
  />
);
}
}
