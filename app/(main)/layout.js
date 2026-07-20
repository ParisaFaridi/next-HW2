import HeaderComponent from "./_components/Header";

export default function MainLayout({ children }) {
  return (
    <>
      <HeaderComponent />
      {children}
    </>
  );
}
