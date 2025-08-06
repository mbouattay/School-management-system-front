import axios from 'axios';
export const deleteEtudaint = async (id: number) => {
  const response = await axios.delete(`/api/users/etudiants/${id}`);
  return response;
};