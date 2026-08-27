const API_KEY="7612bd801b9e45908ebd30383a290147";
export async function fetchNews(){
    const response= await fetch(
        `https://newsapi.org/v2/everything?q=bitcoin&apiKey=${API_KEY}`
    );
    if (!response.ok) {
    throw new Error("Failed to fetch");
    }
    
    return response.json();
}