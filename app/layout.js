import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'DSA Buddy — Smart Practice from Striver A2Z Sheet',
  description: 'Your personal DSA practice companion. Get weighted random problems from Striver\'s A2Z sheet, track progress, and master patterns with smart spaced selection.',
  keywords: 'DSA, Data Structures, Algorithms, Striver, A2Z, LeetCode, GeeksForGeeks, Practice',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}
