import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LoginContainer,
  Logo,
  Divider,
} from "../Login/Login.styles";
import {
  FieldGroup,
  FieldLabel,
  StyledInput,
  InputWithAdornment,
  AdornmentButton,
} from "../Cadastro/Cadastro.styles";
import {
  EsqueciSenhaCard,
  IconWrapper,
  Title,
  Description,
  ActionButton,
  BackToLogin,
  HelperText,
  ResendText,
} from "./EsqueciSenha.styles";
import { 
  Visibility, 
  VisibilityOff, 
  ChevronLeft, 
  CheckCircle 
} from "@mui/icons-material";

type Step = "request" | "verify" | "reset" | "success";

const EsqueciSenha = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("request");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("verify");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("reset");
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("success");
  };

  const renderStep = () => {
    switch (step) {
      case "request":
        return (
          <EsqueciSenhaCard>
            <Logo src="/logo-faex-hub.png" alt="Logo FAEX Hub" />
            <Divider />
            <IconWrapper>
              <img src="/cadastro-passo-02.png" alt="Cadeado" style={{ width: '100px', height: 'auto' }} />
            </IconWrapper>
            <Title>Esqueceu sua senha?</Title>
            <form onSubmit={handleRequestReset}>
              <FieldGroup>
                <FieldLabel>Email</FieldLabel>
                <StyledInput
                  type="email"
                  placeholder="Digite seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </FieldGroup>
              <ActionButton type="submit">Entrar</ActionButton>
              <BackToLogin type="button" onClick={() => navigate("/login")}>
                <ChevronLeft /> Retornar para entrar
              </BackToLogin>
            </form>
          </EsqueciSenhaCard>
        );

      case "verify":
        return (
          <EsqueciSenhaCard>
            <Logo src="/logo-faex-hub.png" alt="Logo FAEX Hub" />
            <Divider />
            <IconWrapper>
              <img src="/cadastro-passo-01.png" alt="Email" style={{ width: '100px', height: 'auto' }} />
            </IconWrapper>
            <Title>Verifique seu email</Title>
            <Description>
              Um link foi enviado para<br />
              <strong>{email || "testeemail@gmail.com"}</strong>
            </Description>
            <form onSubmit={handleVerify}>
              <ActionButton type="submit">Enviar</ActionButton>
              <ResendText>
                Não tem um código? <button type="button">Reenviar</button>
              </ResendText>
              <BackToLogin type="button" onClick={() => navigate("/login")}>
                <ChevronLeft /> Retornar para entrar
              </BackToLogin>
            </form>
          </EsqueciSenhaCard>
        );

      case "reset":
        return (
          <EsqueciSenhaCard>
            <Logo src="/logo-faex-hub.png" alt="Logo FAEX Hub" />
            <Divider />
            <Title>Crie sua nova senha</Title>
            <form onSubmit={handleResetPassword}>
              <FieldGroup>
                <FieldLabel>Senha</FieldLabel>
                <InputWithAdornment>
                  <StyledInput
                    type={showPassword ? "text" : "password"}
                    placeholder="12345@Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <AdornmentButton
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </AdornmentButton>
                </InputWithAdornment>
                <HelperText>Deve ter pelo menos 8 caracteres</HelperText>
              </FieldGroup>

              <FieldGroup>
                <FieldLabel>Confirme sua nova senha</FieldLabel>
                <InputWithAdornment>
                  <StyledInput
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirme sua nova senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <AdornmentButton
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </AdornmentButton>
                </InputWithAdornment>
                <HelperText>Deve ter pelo menos 8 caracteres</HelperText>
              </FieldGroup>

              <ActionButton type="submit">Atualizar senha</ActionButton>
            </form>
          </EsqueciSenhaCard>
        );

      case "success":
        return (
          <EsqueciSenhaCard>
            <Logo src="/logo-faex-hub.png" alt="Logo FAEX Hub" />
            <Divider />
            <IconWrapper>
              <CheckCircle className="success-icon" style={{ fontSize: '80px' }} />
            </IconWrapper>
            <Title>Sua senha foi alterada</Title>
            <Description>
              Basta agora colocar seu e-mail e sua nova<br />
              senha na tela de login para acessar
            </Description>
            <ActionButton type="button" onClick={() => navigate("/login")}>
              Entrar
            </ActionButton>
          </EsqueciSenhaCard>
        );
    }
  };

  return (
    <LoginContainer>
      {renderStep()}
    </LoginContainer>
  );
};

export default EsqueciSenha;
