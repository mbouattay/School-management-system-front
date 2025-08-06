import { Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";
import React from "react";

type Column<T> = {
  header: string;
  render: (record: T) => React.ReactNode;
};

type GenericTableProps<T> = {
  records: T[];
  columns: Column<T>[];
  emptyMessage?: string;
};

function GenericTable<T extends { id?: number | string }>({
  records,
  columns,
  emptyMessage = "Aucune donnée",
}: GenericTableProps<T>) {
  return (
    <Table variant="simple">
      <Thead>
        <Tr>
          {columns.map((col, idx) => (
            <Th key={idx}>{col.header}</Th>
          ))}
        </Tr>
      </Thead>
      <Tbody>
        {records.length === 0 ? (
          <Tr>
            <Td colSpan={columns.length} textAlign="center">
              {emptyMessage}
            </Td>
          </Tr>
        ) : (
          records.map((record) => (
            <Tr key={record.id ?? JSON.stringify(record)}>
              {columns.map((col, idx) => (
                <Td key={idx}>{col.render(record)}</Td>
              ))}
            </Tr>
          ))
        )}
      </Tbody>
    </Table>
  );
}

export default GenericTable;