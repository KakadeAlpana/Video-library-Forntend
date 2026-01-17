import axios from "axios";
import { useEffect, useState } from "react";
import {  useNavigate, useParams } from "react-router-dom";
import type { CategoryContract } from "../contracts/CategoryContract";
import type { VideoContract } from "../contracts/VideoContract";

export function DeleteVideo() {

  const [, setCategories] = useState<CategoryContract[]>();
  const [videos, setVideos] = useState<VideoContract[]>([
    { video_id:0, title:'', description:'', url:'', comments:'', views:0, likes:0, category_id:0 }
  ]);

  let navigate = useNavigate();
  let params = useParams();

  function LoadCategories(){
    axios.get(`http://127.0.0.1:5050/get-categories`)
      .then(response => {
        setCategories(response.data);
      });
  }

  function LoadVideos(){
    axios.get(`http://127.0.0.1:5050/get-video/${params.id}`)
      .then(response => setVideos(response.data));
  }

  useEffect(()=>{
    LoadCategories();
    LoadVideos();
  },[]);

  function handleDeleteClick(){
    axios.delete(`http://127.0.0.1:5050/delete-video/${params.id}`)
      .then(()=>{
        alert('Video Deleted Successfully');
        navigate('/admin-dashboard');
      });
  }

  return (
    <div>
      <h2>Delete Video</h2>
      <h4>Are you sure?</h4>

      <dl>
        <dt>Title</dt>
        <dd>{videos[0].title}</dd>

        <dt>Preview</dt>
        <dd>
          <iframe src={videos[0].url} width="300" height="200"></iframe>
        </dd>
      </dl>

      <button onClick={handleDeleteClick} className="btn btn-danger">Yes</button>
</div>
  )}