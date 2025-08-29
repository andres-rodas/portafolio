import styled from "styled-components";
import Section from "./Section";

const Contenedor = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  margin-top: 2rem;
  gap: 2rem;
  flex-wrap: wrap;
`;

const Card = styled.div`
  background: #f0f8ff; /* Azul muy claro */
  border: 1px solid #90caf9; /* Azul medio */
  border-radius: 16px;
  padding: 1.5rem;
  height: auto;
  width: 28%;
  min-width: 250px;
  box-shadow: 0 4px 10px rgba(25, 118, 210, 0.1);
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 20px rgba(25, 118, 210, 0.25);
    background: #e3f2fd; /* Azul más intenso al hover */
  }

  h3 {
    margin-bottom: 1rem;
    color: #1565c0; /* Azul fuerte para títulos */
    font-size: 1.2rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 0.6rem;
    font-size: 0.95rem;
    color: #333;
    position: relative;
    padding-left: 1.2rem;
    text-align: left;

    &::before {
      content: "✔";
      color: #1976d2; /* Azul principal */
      font-size: 0.8rem;
      position: absolute;
      left: 0;
    }
  }
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2rem;
  color: #1565c0;
  font-family: "Poppins", sans-serif;
  position: relative;
  margin-bottom: 1rem;

  &::after {
    content: "";
    position: absolute;
    width: 60px;
    height: 4px;
    background: #1976d2;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 2px;
  }
`;

const Subtitle = styled.p`
  text-align: center;
  font-size: 1rem;
  color: #666;
  margin-bottom: 2rem;
  font-family: "Montserrat", sans-serif;
`;

const Tarjetas = () => {
  return (
    <Section border id="sobre-mi">
      <Title>Sobre mí</Title>
      <Subtitle>Un vistazo a mis hobbies, gustos y proyectos</Subtitle>
      <Contenedor>
        <Card>
          <h3>Hobbies</h3>
          <ul>
            <li>Leer sobre nuevas tecnologías</li>
            <li>Jugar videojuegos</li>
            <li>Diseño digital o modelado 3D</li>
            <li>Escuchar música</li>
            <li>Deporte</li>
            <li>Viajar</li>
            <li>Ver series</li>
          </ul>
        </Card>
        <Card>
          <h3>Gustos</h3>
          <ul>
            <li></li>
            <li>Programar</li>
            <li>Programar con un grupo</li>
            <li>Socializar</li>
            <li>Bases de Datos</li>
            <li>Programación de videojuegos</li>
          </ul>
        </Card>
        <Card>
          <h3>Proyectos</h3>
          <ul>
            <li>Muelitas: Proyecto escolar </li>
            <li>Elevador con Micro BIT</li>
            <li>Impresora con Micro BIT</li>
            <li>Blog dinámico</li>
            <li>Modelo de Machine Learning</li>
          </ul>
        </Card>
      </Contenedor>
    </Section>
  );
};

export default Tarjetas;
