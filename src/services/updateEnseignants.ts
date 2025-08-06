import axios from 'axios';
export const updateEnseignants = async (id: number,values:any) => {
  const response = await axios.patch(`/api/users/enseignants/${id}`,values);
  return response.data;
};