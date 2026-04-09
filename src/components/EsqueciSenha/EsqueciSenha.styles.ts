import styled from "styled-components";
import { LoginCard, Title as BaseTitle, LoginButton as BaseButton } from "../Login/Login.styles";

export const EsqueciSenhaCard = styled(LoginCard)`
  text-align: center;
  max-width: 440px;
`;

export const IconWrapper = styled.div`
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  
  img {
    width: 64px;
    height: 64px;
    object-fit: contain;
  }
  
  .success-icon {
    width: 80px;
    height: 80px;
    color: #4CAF50;
  }
`;

export const Title = styled(BaseTitle)`
  margin-bottom: 16px;
  color: #1e2533;
`;

export const Description = styled.p`
  font-size: 0.95rem;
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 32px;
  
  strong {
    color: #2d3748;
    font-weight: 600;
  }
`;

export const ActionButton = styled(BaseButton)`
  margin-top: 0;
  margin-bottom: 16px;
`;

export const BackToLogin = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 16px auto 0;
  background: none;
  border: none;
  color: #4a5568;
  font-size: 0.9rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  
  &:hover {
    color: #1e2533;
  }
  
  svg {
    font-size: 18px;
  }
`;

export const HelperText = styled.span`
  display: block;
  font-size: 0.75rem;
  color: #718096;
  margin-top: 4px;
  text-align: left;
`;

export const ResendText = styled.div`
  font-size: 0.85rem;
  color: #4a5568;
  margin-top: 16px;
  
  button {
    background: none;
    border: none;
    color: #1e2533;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
    margin-left: 4px;
    font-family: inherit;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;
