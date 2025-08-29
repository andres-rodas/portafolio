import { useState, useEffect } from "react";
import styled from "styled-components";
import Container from "./Container";
import myPhoto from "../assets/AndresRodas.jpg"; 

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  background: linear-gradient(90deg, #1565c0, #1976d2); /* Azul profesional */
  color: white;
  padding: 0.3rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1000;
`;

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BrandWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BrandImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;   
  object-fit: cover;
  border: 2px solid white;
  cursor: pointer;       
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const Brand = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  font-weight: bold;
  color: #e3f2fd; /* Azul claro */
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: white;
  }
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 2rem;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  a {
    color: #e3f2fd; /* Azul claro */
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9rem;
    line-height: 1.2;
    position: relative;
    transition: color 0.3s ease;

    &:hover {
      color: white;
    }

    &::after {
      content: "";
      position: absolute;
      width: 0%;
      height: 2px;
      background: white;
      left: 0;
      bottom: -4px;
      transition: width 0.3s ease;
    }

    &:hover::after {
      width: 100%;
    }
  }
`;

const Modal = styled.div`
  display: ${({ open }) => (open ? "flex" : "none")};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.85);
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const ModalImage = styled.img`
  max-width: 80%;
  max-height: 80%;
  border-radius: 10px;
  transform: scale(${({ open }) => (open ? "1" : "0.9")});
  opacity: ${({ open }) => (open ? "1" : "0")};
  transition: all 0.3s ease-in-out;
  border: 4px solid #1976d2; /* Borde azul */
  box-shadow: 0 8px 20px rgba(25, 118, 210, 0.3);
`;

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Cerrar modal con Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <Nav>
        <Container>
          <NavContainer>
            <BrandWrapper>
              <BrandImage 
                src={myPhoto} 
                alt="AndresRodas" 
                onClick={() => setOpen(true)} 
              />
              <Brand>Andres Mauricio Rodas</Brand>
            </BrandWrapper>

            <NavLinks>
              <NavItem><a href="#introduccion">Inicio</a></NavItem>
              <NavItem><a href="#contacto">Contacto</a></NavItem>
            </NavLinks>
          </NavContainer>
        </Container>
      </Nav>

      {/* Modal */}
      <Modal open={open} onClick={() => setOpen(false)}>
        <ModalImage src={myPhoto} alt="Foto ampliada" open={open} />
      </Modal>
    </>
  );
};

export default Navbar;
