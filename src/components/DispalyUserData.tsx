type User = {
  name: string;
  email: string;
  age: number;
};

type Props = {
  user: User[];
};

const DispalyUserData = ({ user }: Props) => {
  const [userInf] = user;

  if (!userInf) return <p>No user found</p>;

  const { name, email, age } = userInf;

  return (
    <>
      <h2 style={{ textDecoration: "underLine" }}>User Details</h2>
      <p>
        Name : <strong>{name}</strong>
      </p>
      <p>
        Email: <strong>{email}</strong>
      </p>
      <p>
        Age: <strong>{age}</strong>
      </p>
    </>
  );
};

export default DispalyUserData;
