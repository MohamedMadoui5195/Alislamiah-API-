const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ==============================
   الصفحة الرئيسية
============================== */

app.get("/", (req, res) => {
    res.json({
        name: "Alislamiah API",
        project: "Alislamiah AI",
        status: "online",
        version: "1.0.0"
    });
});


/* ==============================
   اختبار API
============================== */

app.get("/api/test", (req, res) => {

    res.json({
        success: true,
        message: "Alislamiah API works successfully",
        project: "Alislamiah"
    });

});


/* ==============================
   Alislamiah AI
============================== */

app.post("/api/chat", async (req, res) => {

    try {

        const { message } = req.body;

        if (!message || typeof message !== "string") {

            return res.status(400).json({
                success: false,
                error: "Message is required"
            });

        }

        /*
        ======================================
        محرك Alislamiah AI
        ======================================

        سنضع هنا محرك الذكاء الاصطناعي
        الخاص بك في المرحلة القادمة.

        حاليا اختبار فقط.
        */

        const answer =
            "تم استلام رسالتك من Alislamiah AI: " +
            message;

        res.json({

            success: true,

            answer: answer

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            error: "Alislamiah AI server error"

        });

    }

});


/* ==============================
   تشغيل السيرفر
============================== */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        `Alislamiah API running on port ${PORT}`
    );

});