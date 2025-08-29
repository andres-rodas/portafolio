import styled from "styled-components";
import Container from "./Container";

const Foot = styled.footer`
  padding: 2.5rem 0 1.5rem;
  border-top: 4px solid #0a66c2; /* Azul principal */
  margin-top: 3rem;
  background: linear-gradient(135deg, #ffffffff, #fcfcfcff); /* Gradiente azul suave */
  text-align: center;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.05);
`;

const Links = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;

  a {
    position: relative;
    text-decoration: none;
    color: #004182; /* Azul oscuro */
    font-weight: 500;
    transition: color 0.3s ease;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -4px;
      width: 0%;
      height: 2px;
      background: #0a66c2;
      transition: width 0.3s ease;
    }

    &:hover {
      color: #0a66c2;
    }

    &:hover::after {
      width: 100%;
    }
  }
`;

const Social = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #a6dcf5ff; /* Azul claro */
    border-radius: 50%;
    width: 48px;
    height: 48px;
    box-shadow: 0 4px 8px rgba(0, 65, 130, 0.1);
    transition: all 0.3s ease;

    i {
      font-size: 1.4rem;
      color: #004182;
    }

    &:hover {
      background: #0a66c2;
      transform: scale(1.15);
      box-shadow: 0 6px 14px rgba(10, 102, 194, 0.3);

      i {
        color: white;
      }
    }
  }
`;

const Copy = styled.p`
  font-size: 0.8rem;
  color: #555e72; /* Gris azulado */
  margin-top: 1rem;
`;

const Footer = () => {
  return (
    <Foot>
      <Container>
        <Links>
          <a href="#sobre-mi">Sobre mí ↑</a>
          <a href="#contacto">Contáctame ↑</a>
          <a href="#educacion">Educación ↑</a>
          <a href="#introduccion">Introducción ↑</a>
          <a href="#habilidades">Habilidades ↑</a>
          <a href="#experiencia">Experiencia ↑</a>
        </Links>
        <Social>
          <a href="#"><i className="icon ion-social-facebook" /></a>
          <a href="#"><i className="icon ion-social-instagram-outline" /></a>
          <a href="#"><i className="icon ion-social-twitter" /></a>
        </Social>
        <Copy>
          © {new Date().getFullYear()} Miguel Giraldo - Todos los derechos reservados
        </Copy>
      </Container>
    </Foot>
  );
};

export default Footer;
