import Header from "./components/Header";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Menu from "./components/Menu";
import AboutReviews from "./components/AboutReviews";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Highlights />
        <Menu />
        <AboutReviews />
      </main>
    </>
  );
}

export default App;
