const express = require("express");
const router = express.Router();

const supabase = require("../config/supabase");

// GET all khutbahs
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("khutbahs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// CREATE khutbah
router.post("/", async (req, res) => {
  try {
    const { title, audio_url } = req.body;

    const { data, error } = await supabase
      .from("khutbahs")
      .insert([
        {
          title,
          audio_url,
        },
      ])
      .select();

    if (error) {
      return res.status(400).json({ error });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;