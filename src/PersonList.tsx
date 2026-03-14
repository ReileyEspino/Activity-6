import type { Person, PersonListProps } from "./types";

export default function PersonList({ persons, onEdit, onDelete }: PersonListProps) {
  if (persons.length === 0) {
    return <p>No persons added yet.</p>;
  }

  return (
    <div className="person-list">
      {persons.map((person: Person) => (
        <div
          key={person.id}
          className={`person-card ${person.gender === "Male" ? "male" : "female"}`}
        >
          <h3>{person.name}</h3>
          <p>Birthday: {person.birthday}</p>
          <p>Gender: {person.gender}</p>
          <p>Address: {person.address}</p>
          <div className="actions">
            <button onClick={() => onEdit(person)}>Edit</button>
            <button onClick={() => onDelete(person.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
