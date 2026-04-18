import { useState } from 'react';
import './UserProfile.css';

function UserProfile() {
  // State initialized with nested properties: name, email, and address
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    address: {
      street: '123 Main St',
      city: 'Seattle',
      country: 'USA',
    },
  });

  // Local state for each input field
  const [streetInput, setStreetInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [countryInput, setCountryInput] = useState('');

  // Updates the nested address immutably using the spread operator at both levels
  const updateAddress = (street, city, country) => {
    setUserProfile((prevProfile) => ({
      ...prevProfile,           // spread outer object (preserves name and email)
      address: {
        ...prevProfile.address, // spread inner object (preserves any untouched fields)
        street,
        city,
        country,
      },
    }));
  };

  const handleUpdate = () => {
    // Only update fields that have a value; keep existing ones otherwise
    const newStreet = streetInput.trim() || userProfile.address.street;
    const newCity = cityInput.trim() || userProfile.address.city;
    const newCountry = countryInput.trim() || userProfile.address.country;

    updateAddress(newStreet, newCity, newCountry);

    // Clear input fields after update
    setStreetInput('');
    setCityInput('');
    setCountryInput('');
  };

  return (
    <div className="profile-container">
      <h1 className="profile-title">👤 User Profile</h1>

      {/* Input section */}
      <div className="profile-form">
        <h2 className="form-title">Update Address</h2>

        <div className="form-group">
          <label htmlFor="street">Street</label>
          <input
            id="street"
            type="text"
            placeholder={userProfile.address.street}
            value={streetInput}
            onChange={(e) => setStreetInput(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            placeholder={userProfile.address.city}
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            placeholder={userProfile.address.country}
            value={countryInput}
            onChange={(e) => setCountryInput(e.target.value)}
            className="form-input"
          />
        </div>

        <button onClick={handleUpdate} className="update-button">
          Update Address
        </button>
      </div>

      {/* Live display of current user profile state */}
      <div className="profile-display">
        <h2 className="display-title">Current Profile</h2>

        <div className="profile-field">
          <span className="field-label">Name</span>
          <span className="field-value">{userProfile.name}</span>
        </div>

        <div className="profile-field">
          <span className="field-label">Email</span>
          <span className="field-value">{userProfile.email}</span>
        </div>

        <div className="profile-field">
          <span className="field-label">Street</span>
          <span className="field-value">{userProfile.address.street}</span>
        </div>

        <div className="profile-field">
          <span className="field-label">City</span>
          <span className="field-value">{userProfile.address.city}</span>
        </div>

        <div className="profile-field">
          <span className="field-label">Country</span>
          <span className="field-value">{userProfile.address.country}</span>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
