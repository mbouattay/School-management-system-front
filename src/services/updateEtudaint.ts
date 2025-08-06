import axios from 'axios';
export const updateEtudaint = async (id: number,values:any) => {
  const response = await axios.patch(`/api/users/etudiants/${id}`,values);
  return response.data;
};