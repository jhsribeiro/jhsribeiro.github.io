import type { ReactNode } from 'react';
import '../index.css';

export const metadata = {
  title: 'Jhiovana Ribeiro — Dados & IA Generativa',
  description: 'Portfólio de Jhiovana Silva Ribeiro. Engenharia de dados, bancos de dados, RAG e inteligência artificial generativa.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
