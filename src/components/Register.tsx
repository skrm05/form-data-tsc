// import { useState } from "react";
// import { indianStates } from "../stateData.ts";
// type userData = {
//   name: string;
//   email: string;
//   age: number;
//   gender:
// };
// const Register = () => {
//   const [userData, setUserData] = useState({
//     name: "",
//     email: "",
//   });
//   return (
//     <div>
//       <form>
//         <div>
//           <label htmlFor="fullname">Full name:</label>
//           <input type="text" name="fullname" id="fullname" />
//         </div>
//         <div>
//           <label htmlFor="email">Email:</label>
//           <input type="email" name="email" id="email" />
//         </div>
//         <div>
//           <label htmlFor="age">Age:</label>
//           <input type="text" name="age" id="age" />
//         </div>

//         <div>
//           <label htmlFor="gender">Gender: </label>
//           <label htmlFor="male">
//             <input type="radio" id="male" name="gender" />
//             Male
//           </label>
//           <label htmlFor="female">
//             <input type="radio" id="female" name="gender" />
//             Female
//           </label>
//           <label htmlFor="others">
//             <input type="radio" id="others" name="gender" />
//             Others
//           </label>
//         </div>
//         <div>
//           <label htmlFor="state">State: </label>
//           <select name="state" id="state">
//             <option value="">__Select__</option>
//             {indianStates.map((state) => (
//               <option value="">{state}</option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label htmlFor="password">Password: </label>
//           <input type="password" name="password" id="password" />
//         </div>
//         <button>Submit</button>
//       </form>
//     </div>
//   );
// };

// export default Register;
