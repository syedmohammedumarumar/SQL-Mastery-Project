import { useState } from 'react';
import roadmapService from '../services/roadmapService';

export const useResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchResources = async (roadmapId) => {
    setLoading(true);
    try {
      const data = await roadmapService.getResources(roadmapId);
      setResources(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { resources, loading, fetchResources };
};
export default useResources;
