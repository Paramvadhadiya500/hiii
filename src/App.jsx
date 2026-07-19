import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';


function App() {
  const mySkills = ['HTML', 'CSS', 'JavaScript', 'PHP', 'React', 'Node.js', 'Git', 'GitHub', 'MongoDB', 'aws', 'terraform', 'docker', 'kubernetes'];

  return (
    <div>
      <Header name="Param Vadhadiya" />
      <About />
      <Skills skillList={mySkills} />
      <Footer />
    </div>
  );
}

export default App;