export default function Home() {
  return (
    <main style={{
      background: "#081e32",
      color: "#e4c38a",
      minHeight: "100vh",
      fontFamily: "Tahoma, sans-serif",
      textAlign: "center",
      padding: "24px"
    }}>
      <header>
        <h1 style={{
          fontFamily: "Georgia",
          fontSize: "64px",
          marginBottom: "10px"
        }}>ATEN</h1>
        <p>LEGAL GROUP</p>
      </header>

      <section style={{padding: "40px 0"}}>
        <h1>هلدینگ حقوقی آتن</h1>
        <h3>تخصص، دانش، اعتماد</h3>
        <p>مرجع حرفه‌ای خدمات حقوقی و آموزشی</p>
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px"
      }}>
        {[
          ["مدرسه آتن", "آمادگی آزمون‌های حقوقی"],
          ["املاک و معاملات", "خدمات تخصصی حقوقی املاک"]
        ].map(([title, description]) => (
          <article key={title} style={{
            border: "1px solid #c9a66b",
            borderRadius: "18px",
            padding: "30px",
            background: "#142e45"
          }}>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
