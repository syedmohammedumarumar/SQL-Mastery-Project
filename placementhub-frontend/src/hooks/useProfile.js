import { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import profileService from '../services/profileService';

export const useProfile = () => {
  const { profile, setProfile } = useContext(UserContext);
  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const data = await profileService.getProfile();
      setProfile(data);
      return data;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async (profileData) => {
    setLoading(true);
    try {
      const data = await profileService.updateProfile(profileData);
      setProfile(data);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { profile, loading, fetchProfile, saveProfile };
};
export default useProfile;
