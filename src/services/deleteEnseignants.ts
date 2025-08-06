import axios from 'axios';
export const deleteEnseignants = async (id: number) => {
  const response = await axios.delete(`/api/users/enseignants/${id}`);
  return response;
};