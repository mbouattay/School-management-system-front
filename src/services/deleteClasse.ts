import axios from 'axios';
export const deleteClasse = async (id: number) => {
  const response = await axios.delete(`/api/classes/${id}`);
  return response;
};