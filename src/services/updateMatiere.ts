import axios from 'axios';
export const updateMatiere = async (id: number,values:any) => {
  const response = await axios.put(`/api/matieres/${id}`,values);
  return response.data;
};