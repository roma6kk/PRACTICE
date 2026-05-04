import { Box, Input } from '@mui/material';

interface ImoprtProps {
  placeholder: string;
}

export default function Import({ placeholder }: ImoprtProps) {
  return (
    <Box
      component={Input}
      placeholder={placeholder}
      sx={{
        bgcolor: 'white',
        width: '30%',
        mt: 2,
      }}
    />
  );
}
