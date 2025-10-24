import React, { useEffect, useState } from 'react'
import Buttom from '../../ui/Buttom'
import axios from 'axios'
import Card from '../../ui/Card'
import { FaSearch } from 'react-icons/fa';

export default function Header() {

    const [text, setText] = useState("panda");
    const handleClick = () => {
        console.log(`Siz yozdingiz: ${text}`);
        setText()
          getData()
    };
    const [posts, setPosts] = useState([])
    const getData = async function () {
        try {
            const res = await axios.get(`https://www.omdbapi.com/?apikey=8df60ba5&s=${text}`)
            setPosts(res.data.Search)
            console.log(res.data.Search);


        } catch (e) {
            console.log(e);

        }
    }
    useEffect(() => {
        getData()
        setText('')
    }, [])











   return (
        <div className='mt-20 '>
            <div className="flex justify-center border-b border-l border-r max-w-sm mx-auto mb-10 ">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Search Movie"
                    className="p-2 w-full text-gray-800 outline-0"
                />
                <button
                    onClick={handleClick}
                    className=" w-10 flex items-center justify-center cursor-pointer"
                >
                    <FaSearch />
                </button>
            </div>
            <div className='grid grid-cols-4 gap-5'>
                {
                    posts  ?
                        posts.map((post) => {
                            return <div key={post.imdbID} className='text-center mt-2'>
                                <Card Title={post.Title} Poster={post.Poster} Type={post.Type} Year={post.Year}
                                />
                            </div>
                        })
                        : "malumot yo`q"
                }
            </div>

        </div>
    )

}
