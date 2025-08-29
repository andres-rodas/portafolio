import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const IntroWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  line-height: 1.8;
  color: #333;
`;

const Title = styled.h2`
  font-size: 2rem;
  color: #0a66c2; /* Azul principal */
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 60px;
    height: 3px;
    background: #004182;
    margin: 0.6rem auto 0 auto;
    border-radius: 3px;
  }
`;

const Paragraph = styled.p`
  font-size: 1.05rem;
  color: #444;
  margin-top: 1.5rem;
  text-align: justify;
  padding: 1.2rem 1.5rem;
  background: #f4f9ff;
  border-radius: 12px;
  box-shadow: 0px 3px 10px rgba(0, 65, 130, 0.08);
`;

const Highlight = styled.span`
  color: #0a66c2;
  font-weight: bold;
`;

const HomeIntro = () => {
  return (
    <Section border={true} id="introduccion">
      <Container>
        <IntroWrapper>
          <Title>Introducción</Title>
          <Paragraph>
            Bienvenido a mi portafolio. Aquí encontrarás una recopilación de mis{" "}
            <Highlight>proyectos</Highlight>, aprendizajes y experiencias que 
            reflejan mi crecimiento personal y profesional.
            <br /><br />
            Cada sección muestra no solo el resultado final, sino también el{" "}
            <Highlight>proceso creativo</Highlight>, la investigación, la 
            organización y la dedicación que forman parte de mi manera de trabajar.
            <br /><br />
            Este portafolio refleja mis habilidades, mi compromiso con la{" "}
            <Highlight>mejora continua</Highlight> y mi interés por explorar nuevas 
            ideas y desafíos. Mi objetivo es que puedas conocer quién soy, cómo 
            pienso y qué puedo aportar en diferentes contextos.
          </Paragraph>
        </IntroWrapper>
      </Container>
    </Section>
  );
};

export default HomeIntro;
