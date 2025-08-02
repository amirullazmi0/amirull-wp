// contexts/MuiProvider.tsx
"use client";

import React, { ReactNode } from "react";
import { CssBaseline, Stack, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";

interface MuiProviderProps {
  children: ReactNode;
}

const theme = createTheme({
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const MuiProvider = ({ children }: MuiProviderProps) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Reset CSS */}
      <Stack
        sx={{
          minHeight: "100vh",
          width: "100vw",
          bgcolor: "#f7f5fb",
        }}
      >
        {children}
      </Stack>
    </ThemeProvider>
  );
};

export default MuiProvider;
