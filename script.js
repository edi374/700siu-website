const channelID = "UC_KSSM5H6nD5luxVqO-J9dA";
const RSS_Link = "https://www.youtube.com/feeds/videos.xml?channel_id=" + channelID;
const RSS_Proxy_Link = "https://api.allorigins.win/get?url=" + encodeURIComponent(RSS_Link);

async function updateLatestVid() {
    const linkElement = document.getElementById("latest-vid");
    const today = new Date().toISOString().split('T')[0];
    const cachedDate = localStorage.getItem("latestVidDate");
    const cachedUrl = localStorage.getItem("latestVidUrl");

    if (cachedDate === today && cachedUrl) {
        console.log("Chache from today: " + cachedUrl);
        linkElement.href = cachedUrl;
        return;
    }
    console.log("Get new data");
    try {
        const response = await fetch(RSS_Proxy_Link);
        if (!response.ok) throw new Error("proxy error");
        
        const res = await response.json();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(res.contents, "text/xml");
        const videoURL = xmlDoc.querySelector("entry link").getAttribute("href");

        // 5. Neue Daten im localStorage speichern
        localStorage.setItem("latestVidDate", today);
        localStorage.setItem("latestVidUrl", videoURL);

        // 6. Link im HTML setzen
        linkElement.href = videoURL;
        console.log("updated link and saved for today;", today);

    } catch (error) {
        console.error("Error for automated update", error);
    }
}

updateLatestVid();