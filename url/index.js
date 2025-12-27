const http = require("http");
const fs = require("fs");
const url = require("url");

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const log = `${Date.now()} ${req.method} ${parsedUrl.pathname}\n`;

    fs.appendFile("hts.txt", log, (err) => {
        if (err) {
            console.log("Error writing log");
        }

        switch (parsedUrl.pathname) {
            case "/":
                if(req.method=== 'GET') res.end("home page")
                break;

            case "/about":
                const name = parsedUrl.query.myname ;
                res.end(`I am ${name}`);
                break;

            default:
                res.end("404 Error - Page Not Found");
        }
    });
});

server.listen(8000, () => {
    console.log("Server running on port 8000 🚀");
});
