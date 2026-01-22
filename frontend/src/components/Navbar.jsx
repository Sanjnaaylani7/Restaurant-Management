// // src/components/Navbar.jsx
// import React from "react";
// import {Links} from 'react-router-dom';
// import { GiHamburgerMenu }  from "react-icons/gi";
// import{data} from '../restApi.json';

// const Navbar = () => {
//   const [show, setShow]  = useState(false);
//   return (
//     <nav>
//       <div className="logo">SANJNA</div>
//       <div className={show ? "navLinks showmenu": "namLinks"}>
//         <div className="links">
//           {
//             data[0].navbarLinks.map(element=>{
//               reutrn(
//                 <link to={element.link} key={element.id} spy={true} smooth={true} duration={500}>{element.title}</link>
//               )
//             })
//           }

//         </div>
//        <button className="menuBtn">OUR MENU</button>
//       </div>
//       <div className="hamburger" onClick={()=> setShow(!show)}>
//         <GiHamburgerMenu/>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;






import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import api from "../restApi.json"; // ✅ correct import

const Navbar = () => {
  const [show, setShow] = useState(false);
  const navbarLinks = api.data[0].navbarLinks; // ✅ correct access

  return (
    <nav>
      <div className="logo">SANJNA</div>

      <div className={show ? "navLinks showmenu" : "navLinks"}>
        <div className="links">
          {navbarLinks.map((element) => (
            <Link to={`#${element.link}`} key={element.id}>
              {element.title}
            </Link>
          ))}
        </div>
        <button className="menuBtn">OUR MENU</button>
      </div>

      <div className="hamburger" onClick={() => setShow(!show)}>
        <GiHamburgerMenu />
      </div>
    </nav>
  );
};

export default Navbar;
