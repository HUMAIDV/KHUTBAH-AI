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

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("khutbahs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return res.status(500).json(error);
  }

  res.json(data);
});

// // CREATE khutbah
// router.post("/", async (req, res) => {
//   try {
//     const { title, audio_url } = req.body;

//     const { data, error } = await supabase
//       .from("khutbahs")
//       .insert([
//         {
//           title,
//           audio_url,
//         },
//       ])
//       .select();

//     if (error) {
//       return res.status(400).json({ error });
//     }

//     res.json(data);
//   } catch (err) {
//     res.status(500).json({
//       message: err.message,
//     });
//   }
// });

const { spawn } = require("child_process");
const { log } = require("console");

router.post("/", async (req, res) => {
  const { title, audio_url } = req.body;

  const { data, error } = await supabase
    .from("khutbahs")
    .insert([
      {
        title,
        audio_url,
        transcript_status: "pending",
      },
    ])
    .select()
    .single();

  if (error) {
    return res.status(500).json(error);
  }

  // Respond immediately to frontend
  res.json(data);

  // Background processing starts here
  const khutbahId = data.id;

const path = require("path");

const python = spawn(
  path.join(__dirname, "../venv/Scripts/python.exe"),
  ["ai/transcribe.py", audio_url]
);

  let transcript = "";

python.stdout.on("data", (chunk) => {
  console.log("STDOUT:", chunk.toString());

  transcript += chunk.toString();
});

python.stderr.on("data", (data) => {
  console.error("STDERR:", data.toString());
});

python.on("error", (err) => {
  console.error("SPAWN ERROR:", err);
});

python.on("close", async () => {
    console.log("Transcribed Text : ", transcript);
    await supabase
      .from("khutbahs")
      .update({
        arabic_transcript: transcript.trim(),
        transcript_status: "completed",
      })
      .eq("id", khutbahId);

    console.log(`Khutbah ${khutbahId} transcribed`);
  });
});


router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("khutbahs")
    .delete()
    .eq("id", id);

  if (error) {
    return res.status(500).json(error);
  }

  res.json({
    message: "Khutbah deleted successfully",
  });
});


module.exports = router;