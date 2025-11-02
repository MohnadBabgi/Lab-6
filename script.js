function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${date.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookieArr = document.cookie.split(";");
  for (let cookie of cookieArr) {
    cookie = cookie.trim();
    if (cookie.startsWith(name + "=")) {
      return decodeURIComponent(cookie.substring(name.length + 1));
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
}


let likeCount = 0;
let dislikeCount = 0;
let comments = [];


const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeDisplay = document.getElementById("likeCount");
const dislikeDisplay = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const commentBtn = document.getElementById("commentBtn");
const commentList = document.getElementById("commentList");
const resetBtn = document.getElementById("resetBtn");


window.onload = () => {
  const storedLike = getCookie("likeCount");
  const storedDislike = getCookie("dislikeCount");
  const userChoice = getCookie("userVote");
  const storedComments = getCookie("comments");

  if (storedLike) likeCount = parseInt(storedLike);
  if (storedDislike) dislikeCount = parseInt(storedDislike);
  if (storedComments) comments = JSON.parse(storedComments);

  likeDisplay.textContent = likeCount;
  dislikeDisplay.textContent = dislikeCount;
  renderComments();

  if (userChoice) {
    likeBtn.disabled = true;
    dislikeBtn.disabled = true;
    commentBtn.disabled = true;
    commentInput.disabled = true;
  }
};

// --- Like button ---
likeBtn.addEventListener("click", () => {
  if (getCookie("userVote")) return;
  likeCount++;
  likeDisplay.textContent = likeCount;
  setCookie("likeCount", likeCount, 7);
  setCookie("userVote", "like", 7);
  disableVoting();
});

// --- Dislike button ---
dislikeBtn.addEventListener("click", () => {
  if (getCookie("userVote")) return;
  dislikeCount++;
  dislikeDisplay.textContent = dislikeCount;
  setCookie("dislikeCount", dislikeCount, 7);
  setCookie("userVote", "dislike", 7);
  disableVoting();
});

// --- Comment submission ---
commentBtn.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text || getCookie("userCommented")) return;
  comments.push(text);
  setCookie("comments", JSON.stringify(comments), 7);
  setCookie("userCommented", "true", 7);
  renderComments();
  commentInput.value = "";
  disableComment();
});

// --- Render comments ---
function renderComments() {
  commentList.innerHTML = "";
  comments.forEach(comment => {
    const li = document.createElement("li");
    li.textContent = comment;
    commentList.appendChild(li);
  });
}

// --- Disable voting & commenting ---
function disableVoting() {
  likeBtn.disabled = true;
  dislikeBtn.disabled = true;
}

function disableComment() {
  commentBtn.disabled = true;
  commentInput.disabled = true;
}

// --- Reset functionality ---
resetBtn.addEventListener("click", () => {
  deleteCookie("likeCount");
  deleteCookie("dislikeCount");
  deleteCookie("userVote");
  deleteCookie("comments");
  deleteCookie("userCommented");

  likeCount = 0;
  dislikeCount = 0;
  comments = [];

  likeDisplay.textContent = 0;
  dislikeDisplay.textContent = 0;
  commentList.innerHTML = "";

  likeBtn.disabled = false;
  dislikeBtn.disabled = false;
  commentBtn.disabled = false;
  commentInput.disabled = false;
});
