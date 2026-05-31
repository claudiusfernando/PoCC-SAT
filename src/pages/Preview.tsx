// Preview.tsx

import { useEffect, useState } from "react";
import "../App.css";

interface AppResult {
    thumbnail: string;
    title: string;
    author: string;
    description: string;
    rating: number;
    reviews: number;
    downloads: string;
    content_rating?: {
        text: string;
    };
    video: string;
    images?: string[];
    link: string;
}
interface SerpApiResponse {
    app_highlight: AppResult;
}

function Preview() {
    // const [data, setData] = useState<any>(null);
    const [data, setData] = useState<SerpApiResponse | null>(null);
    // const API_KEY =
    //     "4db3e128bc2792df1ed722761ce77cecf40dc3bf54260d7c2d9b172a0e596430";

    // const ENDPOINT = "https://serpapi.com/search.json";

    const params = {
        engine: "google_play_games",
        q: "Genshin",
        hl: "en",
        gl: "us",
    };

    useEffect(() => {
        // const queryString = new URLSearchParams({
        //     ...params,
        //     api_key: API_KEY,
        // }).toString();

        // const url = `${ENDPOINT}?${queryString}`;

        // fetch("https://corsproxy.io/?" + encodeURIComponent(url))
        const queryString = new URLSearchParams(params).toString();
        fetch(`/api/search?${queryString}`)
            .then((res) => res.json())
            .then((result: SerpApiResponse) => {
                console.log(result);
                setData(result);
            })
            .catch((err) => console.error("Error", err))
    }, []);

    if (!data) {
        return <div className="loading">Loading...</div>;
    }


    const app = data?.app_highlight;

    return (
        <div className="container">
            <div className="card">

                <div className="header">
                    <img
                        src={app.thumbnail}
                        alt={app.title}
                        className="thumbnail"
                    />

                    <div className="header-info">
                        <h1 className="title">{app.title}</h1>

                        <p className="author">
                            by {app.author}
                        </p>

                        <p className="description">
                            {app.description}
                        </p>
                    </div>
                </div>

                <div className="stats">
                    <div className="stat-box">
                        <span>⭐</span>
                        <b>{app.rating}</b>
                        <p>Rating</p>
                    </div>

                    <div className="stat-box">
                        <span>💬</span>
                        <b>{app.reviews}</b>
                        <p>Reviews</p>
                    </div>

                    <div className="stat-box">
                        <span>📥</span>
                        <b>{app.downloads}</b>
                        <p>Downloads</p>
                    </div>

                    <div className="stat-box">
                        <span>🧒</span>
                        <b>{app.content_rating?.text}</b>
                        <p>Age Rating</p>
                    </div>
                </div>

                <iframe
                    className="video"
                    src={app.video}
                    title="Trailer"
                    allowFullScreen
                />

                <h2 className="section-title">
                    Preview
                </h2>

                <div className="image-row">
                    {app.images?.slice(0, 8).map(
                        (img: string, i: number) => (
                            <img
                                key={i}
                                src={img}
                                alt={`preview-${i}`}
                                className="preview-image"
                            />
                        )
                    )}
                </div>

                <a
                    href={app.link}
                    target="_blank"
                    rel="noreferrer"
                    className="install-button"
                >
                    Install
                </a>

            </div>
        </div>
    );
}

export default Preview;