import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

const ParagraphTypography = styled(Typography)(({ theme }) => ({
  fontFamily: 'Georgia, Times New Roman, Times, serif',
  fontSize: '1rem',
  letterSpacing: '-0.5px',
  marginBottom: '1rem',
  lineHeight: 1.45,
  // Tailwind preflight strips list markers and indent; restore them for article lists.
  '& ul, & ol': {
    paddingLeft: '2.5rem',
  },
  '& ul': {
    listStyleType: 'disc',
  },
  '& ol': {
    listStyleType: 'decimal',
  },
  [theme.breakpoints.up('sm')]: {
    fontSize: '1.2rem',
  },
}));

export const ArticleSection = ({ children }) => {
  return (
    <Stack
      spacing={2}
      sx={{
        paddingX: 2,
        marginY: 6,
        alignItems: 'center',
      }}
    >
      {children}
    </Stack>
  );
};

export const ArticleSectionHeader = ({ children }) => {
  return (
    <NarrowContainer>
      <Typography variant="h2">{children}</Typography>
    </NarrowContainer>
  );
};

export const SuperSectionHeader = ({ children }) => {
  return (
    <NarrowContainer>
      <Typography variant="h1">{children}</Typography>
    </NarrowContainer>
  );
};

export const SubSectionHeader = ({ children }) => {
  return (
    <NarrowContainer>
      <Typography variant="h3">{children}</Typography>
    </NarrowContainer>
  );
};

export const NarrowContainer = ({ children }) => {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: '50rem',
      }}
    >
      {children}
    </Box>
  );
};

export const ArticleParagraph = ({ children }) => {
  return (
    <NarrowContainer>
      <ParagraphTypography>{children}</ParagraphTypography>
    </NarrowContainer>
  );
};

export const EmphasisTextContainer = ({ children }) => {
  return <NarrowContainer>{children}</NarrowContainer>;
};

export const EmphasisTextParagraph = ({ children }) => {
  return (
    <Typography
      variant="h5"
      sx={{
        marginBottom: '1rem',
      }}
    >
      {children}
    </Typography>
  );
};

export const ArticleContainer = ({ children }) => {
  return <Box component={'article'}>{children}</Box>;
};

export const ArticleContentContainer = ({ children }) => {
  return (
    <Box
      component={'div'}
      sx={{
        paddingY: 2,
      }}
    >
      {children}
    </Box>
  );
};

export const MiniBar = () => {
  return (
    <Divider
      sx={{
        width: '3rem',
        height: '4px',
        border: 0,
        backgroundColor: '#222',
      }}
    ></Divider>
  );
};
