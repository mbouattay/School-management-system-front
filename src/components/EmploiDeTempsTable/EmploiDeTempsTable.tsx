import { Grid, GridItem, VStack } from "@chakra-ui/react"
import DayCard from "../DayCard/DayCard"
import CardSeance from "../CardSeance/CardSeance"

interface Matiere {
  id: number;
  nom: string;
  color: string;
  coefficient: number;
}

interface Enseignant {
  id: number;
  nom: string;
  prenom: string;
  specialite: string;
}

interface SeanceData {
  id: number;
  jour: string;
  heureDeDebut: string;
  heureDeFin: string;
  salle: string;
  matiere: Matiere;
  enseignant: Enseignant;
}

interface EmploiDeTempsTableProps {
  seance?: SeanceData[];
  EditMethode: (Data: any) => void; 
  ClasseId?: number;
}

const EmploiDeTempsTable = ({ seance = [], EditMethode,ClasseId }: EmploiDeTempsTableProps) => {
  console.log(seance)
  const daysOfWeek = [
    { key: "Lundi", color: "purple.700" },
    { key: "Mardi", color: "purple.700" },
    { key: "Mercredi", color: "purple.700" },
    { key: "Jeudi", color: "purple.700" },
    { key: "Vendredi", color: "purple.700" },
  ];
  const mapSeanceData = (seanceItem: SeanceData) => {
    return {
      id: seanceItem.id,
      day: seanceItem.jour,
      startTime: seanceItem.heureDeDebut,
      endTime: seanceItem.heureDeFin,
      subject: seanceItem.matiere?.nom || "Matière non définie",
      teacher: seanceItem.enseignant 
        ? `${seanceItem.enseignant.prenom} ${seanceItem.enseignant.nom}`
        : "Professeur non défini",
      room: seanceItem.salle,
      color: seanceItem.matiere?.color || "blue", 
    };
  };

  return (
    <Grid templateColumns="repeat(5, 1fr)" gap={4}>
      {daysOfWeek.map((day) => (
        <GridItem key={day.key}>
          <DayCard day={day.key} color={day.color} />
          <VStack align="stretch" spacing={3}>
            {seance
              .filter((s) => s.jour === day.key)
              .map((s) => {
                const mappedSeance = mapSeanceData(s);
                return (
                  <CardSeance
                    id={mappedSeance.id}
                    startTime={mappedSeance.startTime}
                    endTime={mappedSeance.endTime}
                    subject={mappedSeance.subject}
                    teacher={mappedSeance.teacher}
                    room={mappedSeance.room}
                    color={mappedSeance.color}
                    onEdit={() => EditMethode(mappedSeance)}
                    ClasseId={ClasseId}
                  />
                );
              })}
          </VStack>
        </GridItem>
      ))}
    </Grid>
  );
};

export default EmploiDeTempsTable;