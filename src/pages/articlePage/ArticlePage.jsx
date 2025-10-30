import Navbar from "../../components/navbar/Navbar";
import styled from "./articlePage.module.css";
import Pic from "./../../assets/images/robot-8449206_1280-removebg-preview.png";
import Footer from "../../components/footer/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../../components/spinner/Spinner";

function ArticlePage() {

    const params = useParams();

    const [article, setarticle] = useState({});

    const [isLoading, setIsLoadung] = useState(false);

    useEffect(() => {
        setIsLoadung(true);
        axios.get(`http://localhost:8000/articles/${params.id}`)
            .then(result => {
                setarticle(result.data);
                setIsLoadung(false);
            })
            .catch(error => {
                console.log(error);
                setIsLoadung(false);
            });
    }, [])



    return (
        <div>
            <Navbar title="پریسیلتو" />

            {
                isLoading ? <Spinner /> :( <div className={styled.articleWrapper}>
                    <div className="container">
                        <h1>{article.title}</h1>
                        <div className={styled.articleInfo}>
                            <span>تاریخ:{article.date}</span>
                            <span>نویسنده:{article.athor}</span>
                            <span>مدت زمان خواندن:{article.readingTime}دقیقه</span>

                        </div>

                        <img src={article.imageUrl} alt="" />

                        <p>{article.content}</p>

                    </div>

                </div>
                )
            }

            <Footer />
        </div>
    );
}

export default ArticlePage;
