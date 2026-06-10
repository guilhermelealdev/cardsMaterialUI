import "./App.css";
import Card from "./components/Card";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#292F36",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          flexGrow: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          justifyItems: "center",
          px: 4,
          py: 2,
          gap: 2,
        }}
      >
        <Card
          nome="Ana Silva"
          idade="22"
          desc="Estudante de Desenvolvimento Web apaixonada por React e UI/UX."
          citacao="A prática leva à evolução."
        />

        <Card
          nome="Carlos Oliveira"
          idade="28"
          desc="Desenvolvedor Full Stack com experiência em Node.js e bancos de dados."
          citacao="Aprender algo novo todos os dias faz a diferença."
        />

        <Card
          nome="Mariana Costa"
          idade="25"
          desc="Designer focada em criar interfaces modernas e acessíveis."
          citacao="Design é inteligência tornada visível."
        />
      </Box>

      <Typography
        component="footer"
        sx={{
          color: "white",
          fontFamily: '"Roboto Condensed", sans-serif',
          fontSize: "1.2rem",
          textAlign: "center",
          pb: 3,
          width: "100%",
        }}
      >
        Feito por Guilherme Fagundes Leal 10/06/2026
      </Typography>
    </Box>
  );
}