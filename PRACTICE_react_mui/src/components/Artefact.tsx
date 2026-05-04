import { Box, Button, Stack, Typography } from '@mui/material';

export default function Artefact() {
  return (
    <Box
      sx={{
        textAlign: 'left',
      }}
    >
      <Typography
        sx={{
          fontSize: 30,
          color: 'white',
        }}
      >
        Новые артефакты
      </Typography>
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          gap: 3,
          py: 3,
        }}
      >
        <Box
          component="img"
          src="../../public/favicon.svg"
          sx={{
            width: '100%',
            maxHeight: 300,
          }}
        ></Box>
        <Box
          sx={{
            bgcolor: 'yellowgreen',
            width: '40%',
            color: 'black',
            textAlign: 'left',
            py: 3,
            px: 2,
          }}
        >
          <Typography
            sx={{
              pb: 2,
            }}
          >
            Kurische Nchrung 24
          </Typography>
          <Typography
            sx={{
              pb: 2,
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni,
            perspiciatis.
          </Typography>
          <Typography
            sx={{
              pb: 6,
            }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit,
            dolore.
          </Typography>
          <Button
            sx={{
              color: 'black',
            }}
          >
            Читать далее
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
