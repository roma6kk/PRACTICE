import { Stack, Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Stack
      sx={{
        justifyContent: 'center',
        gap: 3,
        bgcolor: 'black',
      }}
    >
      <Stack
        direction="row"
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 3,
          pt: 4,
          bgcolor: 'black',
        }}
      >
        <Box component="img" src="../../public/favicon.svg"></Box>
        <Box component="img" src="../../public/favicon.svg"></Box>
        <Box component="img" src="../../public/favicon.svg"></Box>
        <Box component="img" src="../../public/favicon.svg"></Box>
      </Stack>
      <Stack
        sx={{
          bgcolor: 'gray',
          color: 'black',
          textAlign: 'center',
        }}
      >
        <Typography>f&b R 2020</Typography>
      </Stack>
    </Stack>
  );
}
