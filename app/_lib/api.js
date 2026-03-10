const Base_URL = "https://dummyjson.com";

export async function getCourses(){
    const res = await fetch(`${Base_URL}/products`, {
        cache: "no-store",
    });
    if(!res.ok) throw new Error("Failed to fetch api.");
    return res.json();
}

export async function getCourseById(id){
  const res = await fetch(`${Base_URL}/products/${id}`, {
    cache: "no-store",
  });

  if(!res.ok) throw new Error("Failed to fetch course");

  return res.json();
}

export async function getPosts(){
  const res = await fetch(`${Base_URL}/posts`, {
    cache: "no-store",
  });

  if(!res.ok) throw new Error("Failed to fetch posts");

  return res.json();
}

export async function getUsers() {
  const res = await fetch(`${Base_URL}/users`, {
    cache: "no-store",
  });
  console.log("API FILE LOADED");
  if (!res.ok) throw new Error("Failed to fetch users");

  return res.json();
}

export async function getUsersById(id) {
  const res = await fetch(`${Base_URL}/users/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch mentor ${id}`);
  return res.json();
}