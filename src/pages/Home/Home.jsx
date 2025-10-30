import { useEffect, useState } from "react";
import Article from "../../components/article/Article";
import Navbar from "../../components/navbar/Navbar";
import styled from "./home.module.css"
import article from "./../../assets/images/robot-8449206_1280-removebg-preview.png"
import axios from "axios";
import Footer from "../../components/footer/Footer"
import { Link } from "react-router-dom";
import Spinner from "../../components/spinner/Spinner";


function Home() {

    const [articles, setArticles] = useState([]);
    const [isLoading, setIsLoadung] = useState(false);


    useEffect(() => {
        setIsLoadung(true);
        axios.get("http://localhost:8000/articles").then(result => {
            setArticles(result.data);
            setIsLoadung(false);
        }).catch((error) => {
            console.log(error);
            setIsLoadung(false);

        })


    }, [])




    return (
        <div className={styled.homeWrapper}>
            <Navbar title="parisilto" />

            <div className="container">

                <h2>مقالات جدید</h2>

                {
                    isLoading ? <Spinner /> : (<div className={styled.articles}>
                        {
                            articles.map(article => (
                                <Link to={`/article/${article.id}`}>
                                    <Article key={article.id} article={article} />
                                </Link>
                            ))
                        }
                    </div>
                    )
                }

            </div>
            <Footer />
        </div>
    );
}

export default Home;