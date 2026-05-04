import { AppBar, Stack } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ExitToApp } from '@mui/icons-material';

export default function Header() {
  return (
    <AppBar
      sx={{
        bgcolor: '#1C2E2F',
        py: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={3}
        sx={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <a>Каталог</a>
        <a>Галерея</a>
        <a>О лаборатории</a>
        <a>Контакты</a>
        <Stack
          spacing={6}
          direction="row"
          sx={{
            pl: 16,
          }}
        >
          <SearchIcon
            sx={{
              color: 'yellow',
            }}
          />
          <ExitToApp
            sx={{
              color: 'yellow',
            }}
          />
        </Stack>
      </Stack>
    </AppBar>
  );
}
