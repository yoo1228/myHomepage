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


getAllVideos().then(videos => {
    console.log(`合計 ${videos.length} 件の動画を取得しました`);
    console.log(videos);
});



