import app from "./app";
import { config } from "dotenv";

config();

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 API running at http://localhost:${PORT}`);
});
