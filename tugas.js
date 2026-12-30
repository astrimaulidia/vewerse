
function addPost() {

    let username = document.getElementById("username").value;
    let message = document.getElementById("message").value;

    if (username === "") {
        username = "Anonymous Fan";
    }

    if (message === "") {
        alert("Silakan isi pesan terlebih dahulu!");
        return;
    }

    let feed = document.getElementById("feed");

    let post = document.createElement("div");
    post.className = "post";

    let title = document.createElement("h3");
    title.textContent = "💜 " + username;

    let content = document.createElement("p");
    content.textContent = message;

    let like = document.createElement("span");
    like.className = "like";
    like.textContent = "♡ Like";

    like.onclick = function() {
        if (like.textContent === "♡ Like") {
            like.textContent = "♥ Liked";
        } else {
            like.textContent = "♡ Like";
        }
    };

    post.appendChild(title);
    post.appendChild(content);
    post.appendChild(like);

    feed.prepend(post);

    document.getElementById("username").value = "";
    document.getElementById("message").value = "";
}
