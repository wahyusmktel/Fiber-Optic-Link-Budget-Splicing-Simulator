const getAuthHeader = () => {
  const token = localStorage.getItem('auth_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const fetchScenarios = async () => {
  try {
    const response = await fetch('/api/scenarios', {
      headers: {
        'Accept': 'application/json',
        ...getAuthHeader()
      }
    });
    if (!response.ok) throw new Error('Failed to fetch scenarios');
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching scenarios:', error);
    return [];
  }
};

export const submitSimulation = async (payload) => {
  try {
    const response = await fetch('/api/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...getAuthHeader()
      },
      body: JSON.stringify(payload)
    });
    
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to submit simulation');
    }
    
    return result;
  } catch (error) {
    console.error('Error submitting simulation:', error);
    throw error;
  }
};
