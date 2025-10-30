import { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import styled from "./createArticle.module.css";
import Input from "../../components/input/input";
import Textarea from "../../components/textarea/textarea";
import axios from "axios";

function CreateArticle() {

    const [article, setArticle] = useState({
        title: "",
        date: "",
        readingTime: "",
        athor: "",
        message: "",
        imageUrl: "",
    });

    const handleChangeArticle = (e) => {


        setArticle((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));

    };

    const handleChangeArticleMessage = (e) => {
        setArticle((prevState) => ({
            ...prevState,
            message: e.target.value,
        }))
    };

    const handleCreateNewArticle = () => {
        axios.post("http://localhost:8000/articles", {
            id: 9,
            imageUrl: article.imageUrl,
            title: article.title,
            readingTime: article.readingTime,
            date: article.date,
            athor: article.athor,
            content: article.message,

        });


    };



    return (
        <>
            <Navbar title="پریسا بلاگ" />
            <div className={styled.createArticlePage}>
                <div className="container">
                    <h1>ساخت مقاله</h1>

                    <Input label="عنوان" name="title" value={article.title} handleChange={handleChangeArticle} />
                    <Input label="تاریخ" name="date" value={article.date} handleChange={handleChangeArticle} />
                    <Input label="مدت زمان خواندن" name="readingTime" value={article.readingTime} handleChange={handleChangeArticle} />
                    <Input label="نویسنده" name="athor" value={article.athor} handleChange={handleChangeArticle} />
                    <Input label="ادرس عکس" name="imageUrl" value={article.imageUrl} handleChange={handleChangeArticle} />

                    <Textarea label="متن" name="message" value={article.message} handleChange={handleChangeArticleMessage} />

                    <div className={styled.buttonWrapper}>
                        <button onClick={handleCreateNewArticle}>ساخت مقاله</button>
                    </div>


                </div>
            </div>
        </>
    )
}
export default CreateArticle;