import Home from "./pages/Home/Home"
import { Route,Routes } from "react-router-dom";
import AboutUs from "./pages/AboutUs/AboutUs";
import ArticlePage from "./pages/articlePage/ArticlePage";
import CreateArticle from "./pages/createArticle/CreateArticle";

function App() {
  return (
    <div>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/article/:id" element={<ArticlePage/>}/>
        <Route path="/create-article" element={<CreateArticle />}/>

      </Routes>
    </div>
  );
}

export default App;
