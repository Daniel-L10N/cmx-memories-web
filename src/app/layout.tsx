import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeRegistry } from '@/components/ui/ThemeRegistry';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { BrainCircuit } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CMX Memories',
  description: 'Sistema de gestion de memorias - Control Modular MX',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='es'>
      <body className={inter.className}>
        <QueryProvider>
          <ThemeRegistry>
            <Box sx={{ flexGrow: 1 }}>
              <AppBar position='static' elevation={1}>
                <Toolbar>
                  <Box sx={{ mr: 1.5, display: 'flex', alignItems: 'center' }}>
                    <BrainCircuit size={28} color='#60a5fa' />
                  </Box>
                  <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
                    CMX Memories
                  </Typography>
                </Toolbar>
              </AppBar>
              <Box sx={{ p: 3 }}>{children}</Box>
            </Box>
          </ThemeRegistry>
        </QueryProvider>
      </body>
    </html>
  );
}
