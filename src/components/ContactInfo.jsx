import styled from "styled-components";

const ContactSection = styled.section`
  text-align: center;
  padding: 3rem 2rem;
  background: #ffffffff; /* Fondo azul muy claro */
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
    background: #004182; /* Azul oscuro */
    margin: 0.6rem auto 0 auto;
    border-radius: 3px;
  }
`;

const Paragraph = styled.p`
  max-width: 650px;
  margin: 1.5rem auto 2rem;
  line-height: 1.7;
  font-size: 1.05rem;
  color: #333;
  background: #ffffff;
  padding: 1.2rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0px 3px 10px rgba(0, 65, 130, 0.08);
`;

const ContactList = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const ContactItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: #004080; /* Azul intermedio */
  font-weight: 600;
  background: #ffffff;
  padding: 0.9rem 1.3rem;
  border-radius: 14px;
  border-left: 4px solid #0066cc; /* Azul vibrante */
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(-4px) scale(1.03);
    background: #fffdfdff;
    color: #00264d;
  }
`;

const Contact = () => {
  return (
    <ContactSection id="contacto">
      <Title>Contáctame</Title>
      <Paragraph>
        Puedes comunicarte conmigo a través de mis redes sociales o correo
        electrónico. <br />
        <strong>¡Estaré encantado de responderte!</strong>
      </Paragraph>

      <ContactList>
        
        <ContactItem href="https://wa.me/3113433059" target="_blank">
          📱 WhatsApp
        </ContactItem>
        <ContactItem href="https://github.com/andres-rodas" target="_blank">
          💻 GitHub
        </ContactItem>
        <ContactItem href="https://www.instagram.com/22_rodas/" target="_blank">
          📷 Instagram
        </ContactItem>
      </ContactList>
    </ContactSection>
  );
};

export default Contact;
