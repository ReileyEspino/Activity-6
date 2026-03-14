export type Person = {
  id: number;
  name: string;
  birthday: string;
  gender: string;
  address: string;
};

export type PersonFormProps = {
  onSave: (person: Omit<Person, "id">) => void;
  editingPerson: Person | null;
};

export type PersonListProps = {
  persons: Person[];
  onEdit: (person: Person) => void;
  onDelete: (id: number) => void
};