const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {

    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);

            const data = JSON.parse(
                fs.readFileSync(filePath, "utf8")
            );

            for (let id in data.users) {

                if (data.users[id].email === newUser.email) {
                    res.end("Email already exists.");
                    return;
                }

            }

            const id = Object.keys(data.users).length + 1;

            newUser.id = id;

            data.users[id] = newUser;

            fs.writeFileSync(
                filePath,
                JSON.stringify(data, null, 2)
            );

            res.end("User added successfully.");

        });

    }

});

server.listen(3000, () => {
    console.log("Server is running");
});