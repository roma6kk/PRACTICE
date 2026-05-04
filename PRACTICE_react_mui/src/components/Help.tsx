import { Box, Stack, Typography } from '@mui/material';
import Input from './Input';
import SendButton from './SendButton';
export default function Help() {
  return (
    <Box
      sx={{
        backgroundImage:
          'url("https://99px.ru/sstorage/53/2024/06/tmb_359067_704668.jpg")',
        width: '100%',
      }}
    >
      <Stack
        sx={{
          textAlign: 'left',
          py: 4,
          px: 24,
          color: 'white',
        }}
      >
        <Typography variant="h2">Помочь проекту</Typography>
        <Typography>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum
          doloribus ipsum accusamus quam ratione natus, quaerat similique
          assumenda, magni commodi cum officia nostrum architecto. Culpa
          suscipit alias voluptatibus minus excepturi?
        </Typography>
        <Input placeholder="Имя" />
        <Input placeholder="Email" />
        <SendButton />
      </Stack>
    </Box>
  );
}
