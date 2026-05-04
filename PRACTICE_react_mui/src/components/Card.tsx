import { Box, Typography, Stack, Button } from '@mui/material';

export default function Card() {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: 'black',
      }}
    >
      <Box
        component="img"
        src="../../public/favicon.svg"
        sx={{
          width: '100%',
          maxHeight: 90,
        }}
      ></Box>
      <Stack
        sx={{
          alignItems: 'flex-start',
          textAlign: 'left',
          py: 2,
          px: 1,
        }}
      >
        <Typography
          sx={{
            color: 'white',
            fontSize: 16,
          }}
        >
          Fig 1 (Flower){' '}
        </Typography>
        <Typography
          sx={{
            fontSize: 12,
            pt: 1,
            pb: 6,
          }}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
          aspernatur quam voluptates porro fuga tenetur nemo iste, sit adipisci
          eos?
        </Typography>
        <Button
          sx={{
            border: 1,
            color: 'yellowgreen',
            borderRadius: 0,
          }}
        >
          Подробнее
        </Button>
      </Stack>
    </Box>
  );
}
