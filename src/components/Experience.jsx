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



const Experience = () => {
  return (
    <Section border id="sobre-mi">
      <Title>Experiencia</Title>
      <Subtitle>Un vistazo de mis Experiencias</Subtitle>
      <Contenedor>
        <Card>
          <h3>Software Development Engineer:</h3>
          
            <p>
              Amazon
              2018 – 2022.
              Desarrollo de servicios backend escalables con Java, Python y AWS.
              Optimización de APIs y sistemas de recomendación, logrando mejoras en rendimiento y conversión.
              Implementación de pipelines CI/CD con Docker y CodePipeline, reduciendo tiempos de entrega.
              Trabajo en equipos ágiles multidisciplinarios para impulsar proyectos de Prime y Marketplace.
            </p>
        </Card>
        <Card>
          <h3>Application developer</h3>
          <p>
            Microsoft – 2022 – Presente.

            Desarrollo de aplicaciones web y móviles con React, .NET y Azure enfocadas en usabilidad y escalabilidad.

            Diseño de soluciones en la nube optimizadas para alto rendimiento y disponibilidad.

            Automatización de procesos con Azure DevOps, mejorando la eficiencia del ciclo de desarrollo.

            Colaboración con equipos globales para implementar nuevas funcionalidades en productos estratégicos
          </p>
        </Card>
        
      </Contenedor>
    </Section>
  );
};

export default Experience;
