import './globals.css';

export const metadata = {
  title: 'Creative AI Production Voiceover',
  description: 'Generate a narrated voice overview for a multi-tool AI production stack.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
