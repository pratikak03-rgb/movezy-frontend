import { useState } from 'react'
import Admin from './pages/Admin'

function App() {
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState('')
  const [drop, setDrop] = useState('')
  const [msg, setMsg] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)

  const bookNow = async () => {
    if(!customerName || !phone || !pickup || !drop){ 
      alert('Please fill all fields'); 
      return; 
    }
    try{
      const res = await fetch('http://localhost:5000/api/bookings/create',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({customerName, phone, pickupLocation:pickup, dropLocation:drop})
      });
      if(res.ok){
        setMsg('Booking Successful! 🎉 Driver will call you soon');
        setCustomerName(''); setPhone(''); setPickup(''); setDrop('');
      }
    }catch(e){ setMsg('Please check if backend is running'); }
  }

  if (showAdmin) {
    return <div><div style={{padding:'10px'}}><button onClick={()=>setShowAdmin(false)} style={{padding:'10px 20px', borderRadius:'20px', border:'none', background:'#111', color:'#fff', cursor:'pointer'}}>← Back to Booking</button></div><Admin /></div>
  }

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg,#667eea,#764ba2)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Inter, sans-serif', padding:'20px'}}>
      <div style={{background:'white', padding:'40px', borderRadius:'20px', width:'380px', boxShadow:'0 20px 60px rgba(0,0,0,0.3)'}}>
        <div style={{marginBottom:'25px'}}>
          <h1 style={{margin:'0', fontSize:'36px', lineHeight:'1.2', letterSpacing:'-1px', fontWeight:'800'}}>Movezy <span style={{fontSize:'32px'}}>🚚</span></h1>
          <p style={{color:'#666', margin:'8px 0 0', fontSize:'14px', lineHeight:'1.5'}}>Best Moving Service in Pune</p>
        </div>
        
        <label style={{fontSize:'13px', fontWeight:'600'}}>Full Name</label>
        <input value={customerName} onChange={e=>setCustomerName(e.target.value)} placeholder="Ex: Pratik Patil" style={{width:'100%', padding:'14px', margin:'8px 0 18px', borderRadius:'10px', border:'1px solid #ddd', boxSizing:'border-box', fontSize:'15px'}} />

        <label style={{fontSize:'13px', fontWeight:'600'}}>Phone Number</label>
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Ex: 9876543210" style={{width:'100%', padding:'14px', margin:'8px 0 18px', borderRadius:'10px', border:'1px solid #ddd', boxSizing:'border-box', fontSize:'15px'}} />
        
        <label style={{fontSize:'13px', fontWeight:'600'}}>Pickup Location</label>
        <input value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Ex: Warje" style={{width:'100%', padding:'14px', margin:'8px 0 18px', borderRadius:'10px', border:'1px solid #ddd', boxSizing:'border-box', fontSize:'15px'}} />
        
        <label style={{fontSize:'13px', fontWeight:'600'}}>Drop Location</label>
        <input value={drop} onChange={e=>setDrop(e.target.value)} placeholder="Ex: Kothrud" style={{width:'100%', padding:'14px', margin:'8px 0 20px', borderRadius:'10px', border:'1px solid #ddd', boxSizing:'border-box', fontSize:'15px'}} />
        
        <button onClick={bookNow} style={{width:'100%', padding:'14px', background:'#111', color:'white', border:'none', borderRadius:'10px', fontWeight:'700', cursor:'pointer', fontSize:'15px'}}>Book Now 🚀</button>
        
        {msg && <div style={{marginTop:'15px', padding:'12px', background:'#e6ffed', borderRadius:'8px', color:'#0a7a2a', textAlign:'center', fontWeight:'600', fontSize:'14px'}}>{msg}</div>}
        <div style={{textAlign:'center', marginTop:'20px'}}><button onClick={()=>setShowAdmin(true)} style={{background:'none', border:'none', color:'#667eea', cursor:'pointer', fontWeight:'600', textDecoration:'underline', fontSize:'14px'}}>Go to Admin Panel →</button></div>
      </div>
    </div>
  );
}
export default App;