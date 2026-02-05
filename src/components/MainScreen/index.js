import { useState } from "react";

import style from './Mainscreen.module.css'

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";


function MainScreen() {
  const [title, setTitle] = useState('');
  const [mensage, setMensage] = useState('');
  const noMensage = title.trim() && mensage.trim();

  const [postToDelete, setPostToDelete] = useState(null);

  const [postToEdit, setPostToEdit] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const loggedUser = localStorage.getItem("username");


  function handleConfirmDelete() {
  deletePost.mutate(postToDelete.id);
  setPostToDelete(null);
}

  function handleCancelDelete() {
  setPostToDelete(null);
}

  const { data, isLoading } = useQuery({
  queryKey: ["posts"],
  queryFn: async () => {
    const res = await fetch("https://dev.codeleap.co.uk/careers/");
    return res.json();
  },
});


  const queryClient = useQueryClient();

  const createPost = useMutation({
  mutationFn: async (newPost) => {
    const res = await fetch("https://dev.codeleap.co.uk/careers/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });
    return res.json();
  },
  onSuccess: () => {
    queryClient.invalidateQueries(["posts"]); // refaz o GET
  },
});

  const deletePost = useMutation({
  mutationFn: async (id) => {
    await fetch(`https://dev.codeleap.co.uk/careers/${id}/`, {
      method: "DELETE",
    });
  },
  onSuccess: () => {
    queryClient.invalidateQueries(["posts"]);
  },
});

  const editPost = useMutation({
  mutationFn: async ({ id, title, content }) => {
    const res = await fetch(
      `https://dev.codeleap.co.uk/careers/${id}/`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      }
    );
    return res.json();
  },
  onSuccess: () => {
    queryClient.invalidateQueries(["posts"]);
    setPostToEdit(null);
  },
});


  const username = localStorage.getItem("username");

function handleCreatePost() {
  createPost.mutate({
    username,
    title,
    content: mensage,
  });

  setTitle("");
  setMensage("");
}

  return (
    <main>
    <div className={style.content}>
      <div className={style.header}>
        <h1>CodeLeap Network</h1>
      </div>
      <div className={style.retangleMind}>
        <h1>What’s on your mind?</h1>
        <div className={style.group1}>
            <p>Title</p>
            <input type='text' placeholder='Hello world' value={title} onChange={(e) => setTitle(e.target.value)}/>
        </div>
        <div className={style.group1}>
            <p>Content</p>
            <textarea className={style.contenthere}type='text' placeholder='Content here' value={mensage} onChange={(e) => setMensage(e.target.value)}/>
        </div>
        <div className={style.group2}>
          <button className={`${style.btnSubmit} ${title && mensage && noMensage ? style.btnActive : ""}`} type='submit' disabled={!title || !mensage || !noMensage} onClick={handleCreatePost}>Create</button>
        </div>
      </div>
        <section className={style.posts}>
        {isLoading && <p>Loading...</p>}
    
        {data?.results.map((post) => (
            
            <div key={post.id} className={style.post}>
                <div className={style.postHeader}>
                    <div className={style.postHeaderText}>
                        <h1>{post.title}</h1>
                    </div>
                    
                    {post.username === loggedUser && (
            <div className={style.postHeaderSVG}>
                <button className={style.btnDelete} onClick={() => setPostToDelete(post)} >
                    <svg width="32" height="30" viewBox="0 0 32 30" fill="none"><path d="M7.80087 23.75C7.80087 25.125 8.971 26.25 10.4011 26.25H20.8023C22.2324 26.25 23.4025 25.125 23.4025 23.75V8.75H7.80087V23.75ZM10.9992 14.85L12.8324 13.0875L15.6017 15.7375L18.358 13.0875L20.1912 14.85L17.4349 17.5L20.1912 20.15L18.358 21.9125L15.6017 19.2625L12.8454 21.9125L11.0122 20.15L13.7685 17.5L10.9992 14.85ZM20.1522 5L18.852 3.75H12.3514L11.0512 5H6.50073V7.5H24.7027V5H20.1522Z" fill="white"/></svg>
                </button>

                <button className={style.btnEdit} onClick={() => { setPostToEdit(post); setEditTitle(post.title); setEditContent(post.content); }} >
                <svg width="32" height="30" viewBox="0 0 32 30" fill="none"> <path d="M9.10107 21.2663L14.8386 21.2475L27.3615 9.3225C27.853 8.85 28.1234 8.2225 28.1234 7.555C28.1234 6.8875 27.853 6.26 27.3615 5.7875L25.2995 3.805C24.3166 2.86 22.6017 2.865 21.6266 3.80125L9.10107 15.7288V21.2663Z" fill="white" /> </svg>
                </button>
            </div>
)}
                </div>
                <div className={style.postMain}>
                    <div className={style.postMainTextSmall}>
                        <h1>@{post.username}</h1>
                        <p>
                        {new Date(post.created_datetime).toLocaleString()}
                        </p>
                    </div>

                    <div className={style.postMainTextMiddle}>
                        <p>{post.content}</p>
                    </div>
                </div>
            </div>
))}
</section>
        {postToDelete && (
            <div className={style.modalOverlay}>
                <div className={style.modal}>
                    <h2>Are you sure you want to delete this item?</h2>
                <div className={style.modalButtons}>
                    <button className={style.btnCancel} onClick={handleCancelDelete}>Cancel</button>
                    <button className={style.btnConfirm} onClick={handleConfirmDelete}>Delete</button>
                </div>
                </div>
            </div>
)}

        {postToEdit && (
            <div className={style.modalOverlayEdit}>
                <div className={style.modalEdit}>
                    <h1>Edit item</h1>

                <div className={style.group1}>
                    <p>Title</p>
                    <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                </div>

                <div className={style.group1}>
                    <p>Content</p>
                    <textarea className={style.contenthere} value={editContent} onChange={(e) => setEditContent(e.target.value)} />
                </div>

                <div className={style.modalButtons}>
                    <button className={style.btnCancel} onClick={() => setPostToEdit(null)}>Cancel</button>

                    <button className={style.btnConfirm} disabled={!editTitle.trim() || !editContent.trim()} onClick={() => editPost.mutate({ id: postToEdit.id, title: editTitle, content: editContent,})}>Save</button>
                </div>
                </div>
            </div>
)}

    </div>
</main>
  );
}

export default MainScreen