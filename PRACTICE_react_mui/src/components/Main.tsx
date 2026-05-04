import { Box, Stack } from '@mui/material';
import Card from './Card';
import Artefact from './Artefact';

export default function Main() {
  return (
    <Box
      sx={{
        bgcolor: '#1D2F30',
        py: 3,
        px: 24,
      }}
    >
      <Stack
        direction="row"
        sx={{
          gap: 3,
        }}
      >
        <Card />
        <Card />
        <Card />
        <Card />
      </Stack>
      <Artefact />
    </Box>
  );
}
