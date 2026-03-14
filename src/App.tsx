import { useState } from "react";
import PersonForm from "./PersonForm";
import PersonList from "./PersonList";
import "./App.css";
import type { Person } from "./types";

export default function App() {
  // persons state: an array of Person objects
  const [persons, setPersons] = useState<Person[]>([]);
  // editingPerson state: either a Person or null
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);

  // Add or update person
  const handleSave = (person: Omit<Person, "id">) => {
    if (editingPerson) {
      setPersons(
        persons.map((p) =>
          p.id === editingPerson.id ? { ...person, id: p.id } : p
        )
      );
      setEditingPerson(null);
    } else {
      setPersons([...persons, { ...person, id: Date.now() }]);
    }
  };

  // Delete person
  const handleDelete = (id: number) => {
    setPersons(persons.filter((p) => p.id !== id));
  };

  // Edit person
  const handleEdit = (person: Person) => {
    setEditingPerson(person);
  };

  return (
    <div className="app-container">
      <h1>Person Management App</h1>
      <PersonForm onSave={handleSave} editingPerson={editingPerson} />
      <PersonList persons={persons} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}