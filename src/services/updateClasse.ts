import axios from 'axios';
export const updateClasse = async (id: number,values:any) => {
  const response = await axios.put(`/api/classes/${id}`,values);
  return response.data;
};