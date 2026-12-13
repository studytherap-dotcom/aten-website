export const metadata = {
  title: "هلدینگ حقوقی آتن | ATEN",
  description: "تخصص، دانش، اعتماد؛ مرجع خدمات حقوقی و آموزشی آتن",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
