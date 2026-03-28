(async () => {
    // Find the autoplay video element
    const video = document.querySelector("video[autoplay]");
    if (!video) {
        return alert("No autoplay video");
    }

    // Find the date box element
    const dateBox = document.querySelector(".view-clip-date-box");
    if (!dateBox || !dateBox.textContent.trim()) {
        return alert("No date box");
    }

    // Parse the date text
    let dateText = dateBox.textContent.trim().replace(/^[a-z]+,\s*/i, "");
    const match = dateText.match(/^([a-z]{3,})\s+(\d{1,2})\s*-\s*(\d{1,2}):(\d{2})\s*(am|pm)$/i);
    
    if (!match) {
        return alert("Unparseable date");
    }

    // Extract date components
    const [, month, day, hour12, minutes, ampm] = match;
    
    // Month name to number mapping
    const monthMap = {
        jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
        jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
    };
    
    const monthNumber = monthMap[month.slice(0, 3).toLowerCase()];
    if (monthNumber == null) {
        return alert("Bad month");
    }

    // Convert 12-hour time to 24-hour
    let hour = parseInt(hour12, 10);
    if (ampm.toLowerCase() === "pm" && hour !== 12) {
        hour += 12;
    }
    if (ampm.toLowerCase() === "am" && hour === 12) {
        hour = 0;
    }

    // Create date object
    const now = new Date();
    const dateTime = new Date(
        now.getFullYear(),
        monthNumber,
        parseInt(day, 10),
        hour,
        parseInt(minutes, 10)
    );

    // Helper function to pad numbers
    const pad = (num) => String(num).padStart(2, "0");
    
    // Generate filename: DD-MM-YYYY HH-MM.mp4
    const filename = `${pad(dateTime.getDate())}-${pad(dateTime.getMonth() + 1)}-${dateTime.getFullYear()} ${pad(dateTime.getHours())}-${pad(dateTime.getMinutes())}.mp4`;

    // Get video source URL
    const source = video.currentSrc || video.src || (video.querySelector("source") || {}).src;
    if (!source) {
        return alert("No video source");
    }

    // Download the video
    try {
        const response = await fetch(source);
        if (!response.ok) {
            throw new Error("Fetch failed");
        }
        
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
    } catch (error) {
        alert("Download failed (CORS/streaming)");
    }
})();