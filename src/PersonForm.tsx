import { useState, useEffect } from "react";
import type { PersonFormProps } from "./types";

export default function PersonForm({ onSave, editingPerson }: PersonFormProps) {
  const [name, setName] = useState<string>("");
  const [birthday, setBirthday] = useState<string>("");
  const [gender, setGender] = useState<string>("Male");
  const [address, setAddress] = useState<string>("");

  useEffect(() => {
    if (editingPerson) {
      setName(editingPerson.name);
      setBirthday(editingPerson.birthday);
      setGender(editingPerson.gender);
      setAddress(editingPerson.address);
    }
  }, [editingPerson]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !birthday || !gender || !address) {
      alert("Please fill all fields!");
      return;
    }
    // Pass a Person object without id (App will assign id)
    onSave({ name, birthday, gender, address });
    setName("");
    setBirthday("");
    setGender("Male");
    setAddress("");
  };

  return (
    <form onSubmit={handleSubmit} className="person-form">
      <h2>{editingPerson ? "Edit Person" : "Add Person"}</h2>
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="date"
        placeholder="Birthday"
        value={birthday}
        onChange={(e) => setBirthday(e.target.value)}
      />
      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option>Male</option>
        <option>Female</option>
      </select>
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button type="submit">{editingPerson ? "Update" : "Add"}</button>
    </form>
  );
}
