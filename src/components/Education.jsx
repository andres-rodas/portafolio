import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const Item = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  border-left: 4px solid #1e3a8a; /* Azul profesional */
  background: #f0f6ff; /* Azul muy claro */
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(30, 58, 138, 0.1);
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0px 6px 16px rgba(30, 58, 138, 0.25);
  }
`;

const Badge = styled.span`
  background: #dbeafe; /* Azul pastel */
  color: #1e3a8a; /* Azul oscuro */
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
  border: 1px solid #3b82f6; /* Azul medio */
  transition: all 0.3s ease;

  &:hover {
    background: #bfdbfe;
    color: #172554;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    color: #1e3a8a; /* Azul oscuro */
  }

  span {
    font-size: 0.9rem;
    font-style: italic;
    color: #3b82f6;
  }
`;

const TitleContainer = styled.div`
  text-align: center;
  margin-bottom: 2rem;

  h2 {
    color: #1e3a8a;
    margin-bottom: 0.5rem;
  }

  hr {
    width: 60px;
    height: 3px;
    background: #1e3a8a;
    border: none;
    margin: 0 auto;
    border-radius: 2px;
  }
`;

const Education = () => {
  return (
    <Section border={true} id="educacion">
      <Container>
        <TitleContainer>
          <h2>EDUCACIÓN</h2>
          <hr />
        </TitleContainer>

        <Item>
          <Row>
            <div>
              <h3>Ingeniería de Sistemas</h3>
              <Badge>Universidad EAFIT</Badge>
            </div>
            <span>ene. 2021 - dic. 2025</span>
          </Row>
          <ul>
            <li>Proyecto destacado en diseño de arquitecturas de microservicios.</li>
            <li>Participación en grupo de investigación de inteligencia artificial aplicada.</li>
            <li>Mención de honor por rendimiento en programación avanzada en Java y C++.</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Especialización en Ciberseguridad y Redes</h3>
              <Badge>Universidad Nacional de Colombia</Badge>
            </div>
            <span>ene. 2023 - dic. 2023</span>
          </Row>
          <ul>
            <li>Diseño de infraestructura segura en entornos de nube AWS, Azure.</li>
            <li>Proyecto de grado: detección de ataques en redes mediante algoritmos de IA.</li>
            <li>Participación en CTF Capture The Flag de seguridad informática.</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Tecnología en Programación de Sistemas</h3>
              <Badge>Universidad de Antioquia</Badge>
            </div>
            <span>feb. 2020 - nov. 2021</span>
          </Row>
          <ul>
            <li>Desarrollo de software orientado a bases de datos distribuidas.</li>
            <li>Proyecto final: aplicación móvil para gestión de inventarios en PYMES.</li>
            <li>Mención por liderazgo en el semillero de innovación tecnológica.</li>
          </ul>
        </Item>
      </Container>
    </Section>
  );
};

export default Education;
