// // import React from 'react';
// import { Toast, ToastContainer } from "react-bootstrap";

// interface ToasterProps {
//     message: string;
//     header: string;
//     toasterType: string;
//     onClose: () => void;
//     show: boolean;
// }

// export default function Toaster ({ message, toasterType, header, onClose, show }: ToasterProps)  {
    
//     function onExit(key: any) { 
//         console.log("onExit key: ", key);
        
//         // console.log("onExit"); 
//     }
    
//     return (
//         <ToastContainer
//           className="p-3"
//           position={"top-end"}
//           style={{ zIndex: 1 }}
//         >
//           <Toast
//             onClose={onClose}
//             show={show}
//             className="rounded me-2"
//             bg={toasterType.toLowerCase()}
//             key={"asdasdasdsadasdasdasd"}
//             autohide={true}
//             delay={3000}
//             animation={true}
//             onExit={() => onExit("asdasdasdsadasdasdasd")}
//           >
//             <Toast.Header>
//               <img
//                 src="holder.js/20x20?text=%20"
//                 className="rounded me-2"
//                 alt=""
//               />
//               <strong className="me-auto">{header}</strong>
//               <small>{toasterType.toLowerCase()}</small>
//             </Toast.Header>
//             <Toast.Body className={"text-black"}>
//               {message}
//             </Toast.Body>
//           </Toast>
//         </ToastContainer>
//     );
// };

// // export default Toaster;