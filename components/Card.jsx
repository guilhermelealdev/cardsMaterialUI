import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import '../App.css'

export default function Card(props) {
  return (
    <main style={{ width: "30%", height: "65vh", display: "flex", minWidth: "400px" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          height: "100%",
          gap: 0,
          p: 2,
          pb: 0,
          pr: 0,
          pl: 0,
          bgcolor: "#3f4752",
          borderRadius: "8px",
          border: "solid #4e5864 1px",
          boxShadow: "0px 0px 25px rgba(255, 255, 255, 0.132)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            width: "100%",
            justifyContent: "center",
            px: 2,
            mb: 1,
          }}
        >
          <Typography
            sx={{
              color: "white",
              fontFamily: '"Roboto Condensed"',
              fontSize: "1.5rem",
              textAlign: "center",
              width: "100%",
            }}
          >
            Perfil de {props.nome}
          </Typography>
        </Box>

        <AccountCircleIcon sx={{ color: "white", fontSize: "8rem", mb: 1 }} />

        <Box
          sx={{
            bgcolor: "#292F36",
            width: "100%",
            flexGrow: 1,
            p: 3,
            borderBottomLeftRadius: "7px",
            borderBottomRightRadius: "7px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "start",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontFamily: '"Roboto Condensed"',
                fontSize: "1.1rem",
                fontWeight: "bold",
              }}
            >
              Nome:
            </Typography>
            <Typography
              sx={{
                color: "white",
                fontFamily: '"Roboto Condensed"',
                fontSize: "1.1rem",
              }}
            >
              {props.nome}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.5,
              width: "100%",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
                mb: 0.5,
              }}
            >
              <Typography
                sx={{
                  color: "white",
                  fontFamily: '"Roboto Condensed"',
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                }}
              >
                Idade:
              </Typography>
              <Typography
                sx={{
                  color: "white",
                  fontFamily: '"Roboto Condensed"',
                  fontSize: "1.1rem",
                }}
              >
                {props.idade}
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "white",
                fontFamily: '"Roboto Condensed"',
                fontSize: "0.85rem",
                fontStyle: "italic",
                textAlign: "center",
                maxWidth: "95%",
              }}
            >
              "{props.desc}"
            </Typography>
            <Typography
              sx={{
                color: "white",
                fontFamily: '"Roboto Condensed"',
                fontSize: "0.9rem",
                fontStyle: "italic",
                textAlign: "center",
                maxWidth: "95%",
                fontWeight: "bolder",
                mt: 0.5,
              }}
            >
              - {props.citacao}
            </Typography>
          </Box>
        </Box>
      </Box>
    </main>
  );
}