import { useState } from "react";
import DispalyUserData from "./DispalyUserData";

export default function Froms() {
  type userdata = { name: string; email: string; age: number };
  const [userdata, setUserData] = useState<userdata>({
    name: "",
    email: "",
    age: 0,
  });
  const [allData, setAllData] = useState<userdata[]>([]);
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAllData((prev) => [...prev, userdata]);
  }
  return (
    <>
      <div>
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="">Username :</label>
          <input type="text" onChange={handleChange} name="name" />

          <label htmlFor="">Email :</label>
          <input type="email" name="email" id="" onChange={handleChange} />
          <label htmlFor="">Age :</label>
          <input type="text" name="age" id="" onChange={handleChange} />
          <button>Submit</button>
        </form>
        {allData.length !== 0 && <DispalyUserData user={allData} />}
      </div>
    </>
  );
}
