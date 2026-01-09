import React, { useState } from 'react';
import axios from 'axios';

const AddMenu = () => {
  const [menuName, setMenuName] = useState('');
  const [submenuName, setSubmenuName] = useState('');
  const [submenus, setSubmenus] = useState([]);

  // Arrow function to handle menu submit
  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    
    const newMenu = { name: menuName, submenus };

    try {
      const response = await axios.post('http://localhost:3000/menus', newMenu); // Adjust URL to match your backend
      console.log('Menu added:', response.data);
      setMenuName('');
      setSubmenus([]);
    } catch (error) {
      console.error('Error adding menu:', error);
    }
  };

  // Arrow function to handle adding submenus
  const handleAddSubmenu = () => {
    if (submenuName) {
      setSubmenus([...submenus, { name: submenuName }]);
      setSubmenuName('');
    }
  };

  return (
    <form onSubmit={handleMenuSubmit}>
      <input
        type="text"
        value={menuName}
        onChange={(e) => setMenuName(e.target.value)}
        placeholder="Menu Name"
        required
      />
      <div>
        <input
          type="text"
          value={submenuName}
          onChange={(e) => setSubmenuName(e.target.value)}
          placeholder="Submenu Name"
        />
        <button type="button" onClick={handleAddSubmenu}>Add Submenu</button>
      </div>
      <ul>
        {submenus.map((submenu, index) => (
          <li key={index}>{submenu.name}</li>
        ))}
      </ul>
      <button type="submit">Create Menu</button>
    </form>
  );
};

export default AddMenu;
