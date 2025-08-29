// Skills.js
import styled from "styled-components";
import Section from "./Section";

const Contenedor = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  margin-top: 2.5rem;
  gap: 2rem;
  flex-wrap: wrap;
`;

const Card = styled.div`
  background: #f0f8ff; /* Azul muy claro */
  border: 1px solid #90caf9; /* Azul medio */
  border-radius: 16px;
  padding: 1.8rem;
  height: auto;
  width: 28%;
  min-width: 260px;
  box-shadow: 0 4px 10px rgba(25, 118, 210, 0.1);
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 20px rgba(25, 118, 210, 0.25);
    background: #e3f2fd; /* Azul más intenso */
  }

  h3 {
    margin-bottom: 1rem;
    color: #1565c0; /* Azul fuerte */
    font-size: 1.25rem;
    font-weight: 600;
    text-align: center;
    border-bottom: 2px solid #90caf9;
    padding-bottom: 0.5rem;
  }

  ul {
    list-style: none;
    padding: 0;
    margin-top: 1rem;
  }

  li {
    margin-bottom: 0.7rem;
    font-size: 1rem;
    color: #333;
    position: relative;
    padding-left: 1.5rem;
    text-align: left;
    line-height: 1.5;

    &::before {
      content: "✔";
      color: #1976d2; /* Azul principal */
      font-size: 0.85rem;
      position: absolute;
      left: 0;
      top: 2px;
    }
  }
`;

const Title = styled.div`
  text-align: center;
  margin-bottom: 2rem;

  h2 {
    color: #0d47a1;
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }

  .linea {
    width: 60px;
    height: 4px;
    background: #1565c0;
    margin: 0 auto;
    border-radius: 2px;
  }
`;

const Skills = () => {
  return (
    <Section border id="habilidades">
      <Title>
        <h2>Habilidades</h2>
        <div className="linea"></div>
      </Title>

      <Contenedor>
        <Card>
          <h3>Técnicas</h3>
         
            <ul>
            <li>Lenguajes de programación: Python, Java, JavaScript, C#, C++, PHP, etc.</li>
            <li>Desarrollo web: HTML5, CSS3, React, Angular, Node.js.</li>
            <li>Bases de datos: MySQL, PostgreSQL, MongoDB, SQL Server.</li>
            <li>Control de versiones: Git, GitHub, GitLab.</li>
            <li>Pensamiento lógico</li>
            <li>Arquitectura y APIs: REST, GraphQL, microservicios.</li>
          
          </ul>
        </Card>

        <Card>
          <h3>Blandas</h3>
          <ul>
            <li>Resolución de problemas: pensar de forma lógica y creativa.</li>
            <li>Trabajo en equipo: colaborar con desarrolladores, diseñadores y managers.</li>
            <li>Comunicación efectiva: explicar ideas técnicas a personas no técnicas.</li>
            <li>Gestión del tiempo: priorizar tareas y cumplir plazos.</li>
            <li>Adaptabilidad: aprender nuevas tecnologías rápidamente.</li>
            <li>Atención al detalle: detectar errores y mantener calidad en el código.</li>
          </ul>
        </Card>

        
      </Contenedor>
    </Section>
  );
};

export default Skills;
