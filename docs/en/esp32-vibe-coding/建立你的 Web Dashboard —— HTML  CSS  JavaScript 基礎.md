# Build Your Web Dashboard: HTML, CSS and JavaScript Basics

> Goal: understand **how a website is constructed, where it can be hosted, and how it can read Google Sheets data to draw charts**, preparing you for the dashboard project in the next chapter.

## 1. Why Learn HTML, CSS and JavaScript?

A dashboard is a web page made from three parts.

### 1.1 HTML: Structure

- Determines where content belongs.
- Examples include headings, paragraphs, tables and a canvas for drawing.

```html
<h1>My Dashboard</h1>
<div id="chart"></div>
```

### 1.2 CSS: Style

- Determines how the page looks.
- Controls colour, type, spacing and layout.

```css
#chart {
    width: 600px;
    margin: 20px auto;
}
```

### 1.3 JavaScript: Logic

- Provides the behaviour and interaction.
- Connects to Google Sheets through a GAS API.
- Draws charts with libraries such as Plotly.js, Chart.js or ECharts.
- Refreshes data automatically.

```javascript
console.log("Dashboard Ready");
```

## 2. Static and Dynamic Websites

The same dashboard can be deployed in several ways. First identify which category it belongs to.

### 2.1 Static Website

**Characteristics:**

- Consists of files such as `.html`, `.css` and `.js`.
- Does not generate data itself.
- Typical hosts include GitHub Pages and a small ESP32 control page.

Suitable for display pages, scoreboards and small tools.

### 2.2 Dynamic Website

**Characteristics:**

- Retrieves data from a server or writes to a database.
- Reads data through an API, such as JSON supplied by GAS.

Your dashboard uses a hybrid model:

> **A static front end that retrieves data from a GAS back-end API.**

## 3. Where Should the Dashboard Run?

### 3.1 On the ESP32: Not Recommended

An ESP32 can run a web server, but:

- storage may be limited to a few hundred kilobytes;
- chart libraries such as Plotly.js, Chart.js and ECharts are large;
- every front-end change requires reflashing the firmware; and
- performance is limited.

It is appropriate for a small control panel with buttons and LED switches, but not for data visualisation.

### 3.2 On Your Computer: VS Code + Live Server

**Advantages:** easiest to test, compatible with any JavaScript library, and good performance.

**Disadvantages:** the site stops when your computer is off and cannot conveniently be shared.

Use this during development and lessons.

### 3.3 On GitHub Pages, Netlify or Vercel: Recommended

**Advantages:** free, globally accessible and automatically redeployed after front-end changes.

**Note:** a static site cannot connect directly to a database, so it needs a GAS API to retrieve sheet data.

```text
ESP32 → GAS → Google Sheet → Dashboard (JavaScript)
```

### 📘 Exercise: Create Your First Local Website

> Learn how HTML, CSS and JavaScript cooperate in one page. No upload or API is required.

#### Step 1: Create `index.html`

Create a project folder—for example, `F5X15 XXX`—and add `index.html`:

```html
<style>
body {
    font-family: Arial;
    margin: 40px;
}
</style>

<script>
console.log("JS Loaded");
</script>

<h1>ESP32 Dashboard</h1>
<p>Preparing to connect to Google Sheets…</p>
```

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2018.19.30.png" alt="Creating index.html" style="width:50%;" />

#### Step 2: Install Live Server

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2018.03.59.png" alt="Installing Live Server" style="width:45%;" /><img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2018.26.01.png" alt="Starting Live Server" style="width:45%;" />

Install and start **Live Server**.

#### Step 3: Verify the Result

1. You should see a white page with the heading.
2. Open Developer Tools with `F12`, select Console and verify that it says `JS Loaded`.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2018.31.58.png" alt="Local dashboard" style="width:45%;" /><img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2018.31.05.png" alt="JS Loaded in the console" style="width:45%;" />

#### Step 4: Organise the HTML Properly

Add `script.js` and `style.css` to the project folder. Move the contents of the existing `script` and `style` blocks into the matching files, without the `<script>` or `<style>` tags.

Convert the page to a standard HTML document and reference both files in its `head`. In VS Code, enter `html` and choose the HTML5 snippet to generate the document structure.

![Standard HTML structure](/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2019.26.01.png)

#### Common HTML Elements

![Common HTML elements](/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2020.17.52.png)

#### 🔧 Exercise A: Add a Button That Changes the Page Text

Add this inside the `body` of `index.html`:

```html
<button id="btn">Update Content</button>
<p id="result">The button has not been pressed.</p>
```

Add this to `script.js`:

```javascript
window.onload = () => {
    document.getElementById("btn").onclick = () => {
        document.getElementById("result").innerText = "The button was pressed!";
    };
};
```

**Key skill: DOM manipulation.**

#### 🔧 Exercise B: Add a Basic CSS Layout

Add this inside the `body` of `index.html`:

```html
<div id="container">
    <h1>My First Web Dashboard</h1>
    <button id="btn">Click to Update</button>
    <p id="result">Waiting…</p>
</div>
```

Add this to `style.css`:

```css
#container {
    max-width: 600px;
    margin: auto;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 12px;
}
button {
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
}
```

**Key skills:** CSS blocks, borders, centring and layout.

#### 🔧 Exercise C: Add a JavaScript Calculation

Add a number field in an appropriate location:

```html
<input id="num" type="number" placeholder="Enter a number">
<button id="add">Add</button>

<p>Current data: <span id="list">[]</span></p>
<p>Average: <span id="avg">0</span></p>
```

Place this inside `window.onload = () => { ... }` in `script.js`. Replace the earlier `btn` click handler so the JavaScript does not refer to a missing or duplicate control.

```javascript
let arr = [];

document.getElementById("add").onclick = () => {
    const value = Number(document.getElementById("num").value);
    arr.push(value);

    // Update the display
    document.getElementById("list").innerText = JSON.stringify(arr);

    // Calculate the average
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    document.getElementById("avg").innerText = avg.toFixed(2);
};
```

You have practised arrays, DOM updates, calculation logic and immediate front-end interaction—the foundations needed for charting.

#### 🔧 Exercise D: Turn Text into a Live Clock

Add this HTML in an appropriate location:

```html
<p id="clock"></p>
```

Add this JavaScript:

```javascript
setInterval(() => {
    const now = new Date();
    document.getElementById("clock").innerText =
        now.toLocaleTimeString();
}, 1000);
```

You have used `setInterval()`, live UI updates and time formatting. A real-time IoT chart uses the same pattern.

#### 🔧 Exercise E: Draw a Mini Line Chart with Fake Data and Plain JavaScript

No Chart.js is required. Add:

```html
<pre id="chartArea"></pre>
```

Then add:

```javascript
let fake = [24, 26, 25, 28, 27, 20];

function drawChart() {
    const max = Math.max(...fake);
    let str = "";

    fake.forEach(v => {
        const bar = "▇".repeat((v / max) * 20);
        str += `${v}°C  ${bar}\n`;
    });

    document.getElementById("chartArea").innerText = str;
}

drawChart();
```

This turns data into a character chart. Understanding that transformation makes libraries such as Chart.js and ECharts easier to learn, while this beginner exercise has no dependency.

#### 🔧 Exercise F: Reproduce This Result

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-19%2020.20.30.png" alt="Target dashboard result" style="width:40%;" />

## 4. Overall Dashboard Architecture

```mermaid
flowchart LR
    A[Sensor] --> B[ESP32]
    B --> C[HTTP POST]
    C --> D[Google Apps Script]
    D --> E[Google Sheet]

    E -->|fetch| F[HTML + CSS + JavaScript<br/>Dashboard]
```

You will:

- avoid writing a conventional back end;
- avoid building a separate database; and
- use a pure HTML/CSS/JavaScript front end that calls the GAS API.

## 5. Retrieve Data from Google Sheets

Open the sheet created in the previous lesson. If it contains little data, add enough sample rows to make a chart visible; an AI assistant can help generate dummy data.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.53.48.png" alt="Sample Google Sheets data" style="width:50%;" />

Open **Extensions → Apps Script**.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.56.22.png" alt="Opening Apps Script" style="zoom:40%;" />

Add a `doGet` function alongside the existing `doPost`:

```javascript
function doGet(e) {
  const sheet = SpreadsheetApp.getActive().getSheetByName('ESP32_Data');
  const rows = sheet.getDataRange().getValues();

  const output = rows.map(r => ({
    timestamp: r[0],
    device:    r[1],
    value:     r[2],
    extra:     r[3]
  }));

  return ContentService
    .createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}
```

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.57.47.png" alt="Adding doGet to Apps Script" style="width:50%;" />

After deployment, `https://script.google.com/.../exec` returns the whole sheet as JSON.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.58.45.png" alt="Deploying the script" style="width:30%;" /><img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.59.16.png" alt="Deployment URL" style="width:50%;" />

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2015.59.37.png" alt="Opening the API URL" style="width:45%;" /><img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2016.00.18.png" alt="JSON response" style="width:45%;" />

Add this to the front-end `script.js`:

```javascript
const url = "YOUR_GAS_URL";

fetch(url)
  .then(r => r.json())
  .then(data => {
      console.log(data);
  });
```

If the data appears in the browser console (`F12`), you are ready to draw a chart.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2016.08.30.png" alt="Data displayed in the browser console" style="width:60%;" />

## 6. Plot the Data on the Dashboard

In an AI tool, write a prompt that clearly states the data source, retrieval mechanism, charting library, chart type and refresh requirements.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2016.23.44.png" alt="Structured dashboard prompt" style="zoom:40%;" />

Place the generated result in the front end and inspect it.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2017.38.37.png" alt="Dashboard chart" style="width:45%;" />

Add data to Google Sheets, wait for the next refresh, and check whether the line chart updates.

<img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2017.40.30.png" alt="Adding fresh data" style="width:45%;" /><img src="/media/建立你的%20Web%20Dashboard%20——%20HTML%20CSS%20JavaScript%20基礎/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-11-24%2017.41.01.png" alt="Updated line chart" style="width:45%;" />

Decide whether the dashboard should be a live monitor, a fixed time window such as the most recent hour, or a statistical view using histograms and pie charts. Plotly.js includes many statistical chart types that can produce polished visualisations with very little code.

## 7. Summary

- Dashboard = HTML for structure + CSS for appearance + JavaScript for data and charts.
- A static host such as GitHub Pages is well suited to deployment.
- The ESP32 itself is a poor dashboard host because of storage and performance limits.
- Google Sheets acts as the data store.
- GAS acts as the API.
- The dashboard uses JavaScript to retrieve and visualise the data.

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
