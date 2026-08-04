import { useState } from 'react';
import companyService from '../services/companyService';

export const useCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCompanies = async (filters) => {
    setLoading(true);
    try {
      const data = await companyService.getAll(filters);
      setCompanies(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch companies');
    } finally {
      setLoading(false);
    }
  };

  return { companies, loading, error, fetchCompanies };
};
export default useCompanies;
