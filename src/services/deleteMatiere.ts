import axios from 'axios';
export const deleteMatiere = async (id: number) => {
  const response = await axios.delete(`/api/matieres/${id}`);
  return response;
};