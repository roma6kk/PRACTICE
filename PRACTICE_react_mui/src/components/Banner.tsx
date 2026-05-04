import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Banner() {
  return (
    <Box
      sx={{
        height: 400,
        backgroundImage:
          'url("https://99px.ru/sstorage/53/2024/06/tmb_359067_704668.jpg")',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
      }}
    >
      <Container sx={{}}>
        <Typography variant="h2" component="h1">
          Заголовок Баннера
        </Typography>
        <Typography variant="h5" sx={{ mb: 4 }}>
          Подзаголовок с описанием вашего предложения или акции.
        </Typography>
        <Button variant="text" endIcon={<ArrowForwardIcon />}>
          Исследовать
        </Button>
      </Container>
    </Box>
  );
}
