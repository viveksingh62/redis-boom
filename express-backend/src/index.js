import express from "express";
import { createClient } from "redis";
const client = createClient();
const app = express();
app.use(express.json());
async function Startredisserver() {
    try {
        await client.connect();
        app.listen(8080, () => {
            console.log(`server is connected to port 8080`);
        });
    }
    catch (err) {
        console.log("failed to connect redis client ", err);
    }
}
app.post("/submit", async (req, res) => {
    const { problemId, userId, code, language } = req.body;
    try {
        await client.lPush("submission", JSON.stringify({ problemId, userId, code, language }));
        res.json({
            message: "submission received"
        });
    }
    catch (err) {
        res.json({
            message: "submission failed"
        });
    }
});
Startredisserver();

//# sourceMappingURL=index.js.map