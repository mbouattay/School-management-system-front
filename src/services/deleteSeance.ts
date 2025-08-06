import axios from 'axios';
export const deleteSeance = async (id: number) => {
  const response = await axios.delete(`/api/seances/${id}`);
  return response;
};