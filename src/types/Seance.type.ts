export type TSeance = {
    id?: number;
    jour: string;
    heureDeDebut: string;
    heureDeFin: string;
    salle:string;
    emploiDeTempsId?:number;
    matiereId: number;
    enseignantId:number
}