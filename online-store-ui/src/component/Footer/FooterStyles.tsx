// import styled from "styled-components";

// export const Box = styled.div`
//     padding: 5% 2.5%;
//     background: black;
//     // position: absolute;
//     bottom: 0;
//     width: 95%;

//     @media (max-width: 1000px) {
//         // padding: 70px 30px;
//     }
// `;

export const Box = {
  padding: "5% 2.5%",
  background: "black",
  // position: "absolute",
  bottom: 0,
  width: "95%",

  "@media (max-width: 1000px)": {
    // padding: "70px 30px",
  },
};

export const FooterContainer = {
  backgroundColor: "#556888",
  padding: "4rem 0 2rem 0",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  "@media (max-width: 1000px)": {
    flexDirection: "column",
  },
};

export const Column = {
  display: "flex",
  flexDirection: "column",
  textAlign: "left",
  marginLeft: "60px",
};

export const Row = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
  gridGap: "20px",
  "@media (max-width: 1000px)": {
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  },
};

export const FooterLink = {
  color: "#fff",
  margin: "20px",
  fontSize: "18px",
  textDecoration: "none",
  ":hover": {
    color: "green",
    transition: "200ms ease-in",
  },
};

export const Heading = {
  color: "#fff",
  margin: "20px",
  fontSize: "24px",
  fontWeight: "bold",
};

export const FooterStyle = {
  backgroundColor: "#7B89A1",
};

// export const FooterLink = {
//     color: "#fff",
//     margin: "20px",
//     fontSize: "18px",
//     textDecoration: "none",
//     ":hover": {
//         color: "green",
//         transition: "200ms ease-in",
//     },
// };
