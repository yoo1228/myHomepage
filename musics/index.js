const API_KEY = "AIzaSyCYK6kEFDyEaFqA2gOOQ8zDT2_PBYazIUM";
const PL_ID = "PLQ42QS_xzCP8";


async function getAllVideos() {
    let allItems = [];
    let nextPageToken = "";

    try {
        do {
            const pageParam = nextPageToken ? `&pageToken=${nextPageToken}` : "";
            const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${PL_ID}&maxResults=50&key=${API_KEY}${pageParam}`;

            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`HTTP error😡: ${res.status}`);
            }

            const data = await res.json();

            if (data.items) {
                allItems = allItems.concat(data.items);
            }


            nextPageToken = data.nextPageToken;

        } while (nextPageToken);

        return allItems;

    } catch (error) {
        console.error("Error😡: ", error);
        return allItems; 
    }
}

const button = document.getElementById("random");
const player = document.getElementById("player");

getAllVideos().then(videos => {
    console.log(`取得成功、合計 ${videos.length} `);
    const list = videos;

    if (list.length != 0){
        button.disabled = false;
        button.textContent = "ランダム";

        button.addEventListener("click", (ev) =>{
            ev.preventDefault();
            const vId = list[Math.floor(Math.random() * list.length)].snippet.resourceId.videoId;
            player.src = `https://www.youtube.com/embed/${vId}`;
        });

        button.click();
    }else{
        button.textContent = "読み込みに失敗した";
        const vId = "dQw4w9WgXcQ";
        player.src = `https://www.youtube.com/embed/${vId}`;
    }

});

