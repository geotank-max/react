import React from 'react';
import UserProfile  from './Class/Props/UserProfile';

function App() {
  //Object Data
  const userAddress = {
    city: 'Phnom Penh',
    country: 'Cambodia',
    zipCode: '120404',
  };

  // Array Data
  const userSkills = ['HTML', 'CSS', 'JavaScript', 'React'];

  return (
    <div style={{ padding: '40px' }}>
      <h1>React props Example</h1>

      <UserProfile
        name="Sokha"
        age={24}
        isOnline={true}
        address={userAddress}
        skills={userSkills}
      />
    </div>
  )
}

export default App;