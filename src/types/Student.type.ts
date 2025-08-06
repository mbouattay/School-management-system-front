export type TStudent = {
    id?: number;
    nom: string;
    prenom: string;
    email: string;
    classe: number;
    matricule?: string;
    dateDeNaissance?: Date;
    role?:string;
}