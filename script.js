const activityData = {
	"ACT1": { 
        title: "2026 Calendar", 
        file: "fafa", 
        category: "html_css",
    },
    "calendar": { 
        title: "2026 Calendar", 
        file: "MID EXAM (Calendar)/2026 CALENDAR.html", 
        category: "main",
    },
    "regform": { 
        title: "Registration Form", 
        file: "Forms.html", 
        category: "main",
    }
};

const activityKeys = Object.keys(activityData);
let currentActivityKey = "";

// 2. NAVIGATION BETWEEN SECTIONS
function showSection(id) {
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'activities') {
        backToActivities();
    }
    window.scrollTo(0,0);
}

// 3. ACTIVITY LIST LOGIC
function showSubActivities() {
    document.getElementById('activity-list').style.display = 'none';
    document.getElementById('sub-activity-grid').style.display = 'grid';
    document.getElementById('activity-viewer').style.display = 'none';
}

function backToActivities() {
    document.getElementById('activity-list').style.display = 'grid';
    document.getElementById('sub-activity-grid').style.display = 'none';
    document.getElementById('activity-viewer').style.display = 'none';
}

// 4. VIEWER LOGIC
function openActivity(key) {
    currentActivityKey = key;
    document.getElementById('activity-list').style.display = 'none';
    document.getElementById('sub-activity-grid').style.display = 'none';
    document.getElementById('activity-viewer').style.display = 'block';
    renderActivity();
}

async function renderActivity() {
    const data = activityData[currentActivityKey];
    const output = document.getElementById('output-display');
    const codeText = document.getElementById('code-text');
    const navButtons = document.querySelector('.nav-buttons');

    try {
        // 1. I-load ang LIVE OUTPUT sa Iframe
        output.innerHTML = `<iframe src="${data.file}" style="width: 100%; height: 600px; border: none; background: white; border-radius: 8px;"></iframe>`;

        // 2. AUTOMATIC CODE FETCH
        // Hihiramin ng script ang text sa loob ng file mo
        const response = await fetch(data.file);
        if (!response.ok) throw new Error();
        const content = await response.text();
        
        // I-paste ang code sa text area
        codeText.innerText = content;

    } catch (error) {
        // Kapag naka-offline/Notepad local, ito ang lalabas
        codeText.innerText = "Automatic code view works only when uploaded to Netlify/GitHub.";
    }

    // Navigation Buttons Logic
    navButtons.style.display = (data.category === "html_css") ? "flex" : "none";

    output.classList.add('active');
    document.getElementById('code-display').classList.remove('active');
    window.scrollTo(0, 0);
}

function changeActivity(direction) {
    const subKeys = activityKeys.filter(key => activityData[key].category === "html_css");
    let index = subKeys.indexOf(currentActivityKey);
    index += direction;

    if (index >= subKeys.length) index = 0;
    if (index < 0) index = subKeys.length - 1;

    currentActivityKey = subKeys[index];
    renderActivity();
}

function toggleCode() {
    const out = document.getElementById('output-display');
    const cod = document.getElementById('code-display');
    
    if(out.classList.contains('active')) {
        out.classList.remove('active');
        cod.classList.add('active');
    } else {
        cod.classList.remove('active');
        out.classList.add('active');
    }
}