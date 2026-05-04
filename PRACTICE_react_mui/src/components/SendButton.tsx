import { Button } from '@mui/material';

export default function SendButton() {
  return (
    <Button
      sx={{
        width: '30%',
        mt: 2,
        bgcolor: 'yellowgreen',
        borderRadius: 0,
        color: 'black',
      }}
    >
      Отправить
    </Button>
  );
}
