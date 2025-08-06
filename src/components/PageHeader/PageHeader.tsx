import { Box, Flex, HStack, Select, Text } from "@chakra-ui/react"
import ButtonAjoute from "../ButtonAjoute/ButtonAjoute"
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import actGetClasses from "../../store/classes/act/actGetClasses";
import UseClasse from "../../hooks/UseClasse";
import UseMatiere from "../../hooks/UseMatiere";

interface PageHeaderProps {
    onOpen: () => void;
    setSelectedTrimester?: (trimester: string) => void;
    selectedTrimester?: string;
    PageTitle: string;
    btnTitle: string;
    sousTitle: string;
    emploiHeader: boolean;
    showNoteFilters?: boolean;
    showBtnAjoute?: boolean;
    bulletinHeader?: boolean;
    
}

const PageHeader = ({ onOpen, PageTitle, btnTitle, sousTitle, emploiHeader, showNoteFilters, bulletinHeader ,setSelectedTrimester,selectedTrimester }: PageHeaderProps) => {
    const dispatch = useAppDispatch();
    const trimesterOptions = ["Premier trimestre", "Deuxième trimestre", "Troisième trimestre"];
    const { records } = useAppSelector((state) => state.classes);
    const { matieres } = useAppSelector((state) => state.matieres)
    const { handleClasse, classeId } = UseClasse()
    const { handleMatiere, matiereId } = UseMatiere()

    useEffect(() => {
        if (records.length === 0) {
            dispatch(actGetClasses())
        }
    }, [records.length, dispatch])

    return (
        <Flex justify="space-between" align="center" mb={6}>
            <Box>
                <Text fontSize="2xl" fontWeight="bold" mb={1}>
                    {PageTitle}
                </Text>
                <Text color="gray.500">{sousTitle}</Text>
                {!emploiHeader && showNoteFilters && (
                    <HStack spacing={4} mt={4}>
                        <Select
                            value={classeId || ""}
                            onChange={(e) => handleClasse(e.target.value)}
                            w="160px"
                            bg="white"
                            placeholder="Sélectionner une classe"
                        >
                            {records.map((className) => (
                                <option key={className.id} value={className.id}>
                                    {className.nom}
                                </option>
                            ))}
                        </Select>
                        <Select 
                            value={bulletinHeader ? selectedTrimester : matiereId} 
                            onChange={(e) =>
  bulletinHeader
    ? setSelectedTrimester && setSelectedTrimester(e.target.value)
    : handleMatiere(e.target.value)
}
                            w="180px" 
                            bg="white"
                            placeholder={bulletinHeader ? "Sélectionner un trimestre" : "Sélectionner une matière"}
                        >
                            {bulletinHeader 
                                ? trimesterOptions.map((trimester) => (
                                    <option key={trimester} value={trimester}>
                                        {trimester}
                                    </option>
                                ))
                                : matieres.map((subject) => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.nom}
                                    </option>
                                ))
                            }
                        </Select>
                    </HStack>
                )}
            </Box>
            {emploiHeader ? (
                <HStack spacing={4}>
                    <Select
                        value={classeId || ""}
                        onChange={(e) => handleClasse(e.target.value)}
                        w="160px"
                        bg="white"
                        placeholder="Sélectionner une classe"
                    >
                        {records.map((className) => (
                            <option key={className.id} value={className.id}>
                                {className.nom}
                            </option>
                        ))}
                    </Select>
                    {!bulletinHeader && <ButtonAjoute onOpen={onOpen} title={btnTitle} />}
                </HStack>
            ) : (
                !bulletinHeader && <ButtonAjoute onOpen={onOpen} title={btnTitle} />
            )}
        </Flex>
    )
}

export default PageHeader