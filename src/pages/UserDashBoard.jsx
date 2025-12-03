import React, { useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { AxiosInstance } from "../routes/AxiosInstance";
import TextField from "@mui/material/TextField";

const UserDashBoard = () => {
  const [user, setUser] = useState({});
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleBlog = (e) => {
    let { name, value } = e.target;
    setNewBlog({ ...newBlog, [name]: value });
  };

  let { id } = useParams(); // { id: "bd08"}
  console.log(id); // bd08

  async function getAuthUser() {
    let { data } = await AxiosInstance(`/users/${id}`);
    console.log(data);
    setUser(data);
  }

  useEffect(() => {
    getAuthUser();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(newBlog);

    let payload = {
      ...newBlog,
      createdBy: {
        _id: user.id,
        userName: user.userName,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    let res = await AxiosInstance.post("/blogs", payload);
    console.log(res);
    if(res.status === 201){
        toast.success("Blog created")
        navigate("/")
    }else{
        toast.error("Failed to create")
    }


    setNewBlog({title:"", category:"", description:""})
    }

  };

  return (
    <div>
      <section className="flex">
        <aside className="p-5 w-[20%] bg-white shadow-xl h-[calc(100vh-80px)]">
          <div className="text-2xl font-semibold">Create Blog</div>
        </aside>
        <article className="p-5 h-[calc(100vh-80px)]">
          <h1 className="text-center font-extrabold text-4xl">
            User Dashboard
          </h1>
          <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-10">
            <h2 className="text-center font-extrabold text-2xl"></h2>
            <TextField
              label="Category"
              type="text"
              variant="outlined"
              fullWidth
              name="category"
              value={newBlog.category}
              onClick={handleBlog}
            />

            <TextField
              label="title"
              type="text"
              variant="outlined"
              fullWidth
              name="category"
              value={newBlog.category}
              onClick={handleBlog}
            />

            <TextField
              label="description"
              type="text"
              variant="outlined"
              fullWidth
              name="category"
              value={newBlog.category}
              onClick={handleBlog}
            />
            <button type="submit" className="bg-orange-300">
              Create
            </button>
          </form>
        </article>
      </section>
    </div>
  );

}
export default UserDashBoard;
