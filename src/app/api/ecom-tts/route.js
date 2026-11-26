import { NextResponse } from "next/server";

// Voice persona mapping across free Neural TTS engines
const VOICE_PROFILES = {
  aria: {
    label: "Aria (Warm US Female)",
    tiktokVoice: "en_us_001",
    pollyVoice: "Joanna",
    googleTl: "en-US",
    elevenLabsId: "21m00Tcm4TlvDq8ikWAM", // Rachel
    openaiVoice: "nova",
    deepgramModel: "aura-asteria-en",
  },
  brian: {
    label: "Brian (British Executive)",
    tiktokVoice: "en_uk_001",
    pollyVoice: "Brian",
    googleTl: "en-GB",
    elevenLabsId: "onwK4e9ZLuTAKqWW03F9", // Daniel
    openaiVoice: "onyx",
    deepgramModel: "aura-helios-en",
  },
  ava: {
    label: "Ava (Expressive US Female)",
    tiktokVoice: "en_us_002",
    pollyVoice: "Kendra",
    googleTl: "en-US",
    elevenLabsId: "EXAVITQu4vr4xnSDxMaL", // Bella
    openaiVoice: "shimmer",
    deepgramModel: "aura-luna-en",
  },
  matthew: {
    label: "Matthew (Calm US Male)",
    tiktokVoice: "en_us_006",
    pollyVoice: "Matthew",
    googleTl: "en-US",
    elevenLabsId: "ErXwobaYiN019PkySvjV", // Antoni
    openaiVoice: "echo",
    deepgramModel: "aura-orion-en",
  },
};

// Clean text for natural spoken cadence (expand abbreviations & symbols)
function normalizeForSpeech(raw) {
  return raw
    .replace(/#ORD-(\d+)/gi, "Order $1")
    .replace(/ORD-(\d+)/gi, "Order $1")
    .replace(/\bRMA\b/g, "return authorization")
    .replace(/\bETA\b/g, "estimated arrival")
    .replace(/\bDHL\b/g, "D H L")
    .replace(/\bUPS\b/g, "U P S")
    .replace(/•/g, ", ")
    .replace(/, /g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

// Split text into safe chunks (< 240 chars) for neural endpoints
function splitIntoSentences(text, maxLen = 220) {
  const rawSentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const chunks = [];
  let current = "";

  for (const s of rawSentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if ((current + " " + trimmed).trim().length <= maxLen) {
      current = (current + " " + trimmed).trim();
    } else {
      if (current) chunks.push(current);
      if (trimmed.length <= maxLen) {
        current = trimmed;
      } else {
        // Hard split long sentence by commas or words
        const words = trimmed.split(" ");
        let sub = "";
        for (const w of words) {
          if ((sub + " " + w).trim().length <= maxLen) {
            sub = (sub + " " + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const rawText = typeof body?.text === "string" ? body.text.trim() : "";
    const voiceKey = body?.voice && VOICE_PROFILES[body.voice] ? body.voice : "aria";
    const profile = VOICE_PROFILES[voiceKey];

    if (!rawText) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const cleanText = normalizeForSpeech(rawText).slice(0, 750);

    // -------------------------------------------------------------------------
    // TIER 1: Optional Server-Secured API Keys (Deepgram Aura / ElevenLabs / OpenAI)
    // -------------------------------------------------------------------------
    if (process.env.DEEPGRAM_API_KEY) {
      const dgRes = await fetch(
        `https://api.deepgram.com/v1/speak?model=${profile.deepgramModel}`,
        {
          method: "POST",
          headers: {
            Authorization: `Token ${process.env.DEEPGRAM_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text: cleanText }),
        }
      );
      if (dgRes.ok) {
        const audioBuffer = await dgRes.arrayBuffer();
        return new NextResponse(audioBuffer, {
          headers: {
            "Content-Type": "audio/mpeg",
            "X-Voice-Engine": "Deepgram-Aura-Neural",
          },
        });
      }
    }

    if (process.env.ELEVENLABS_API_KEY) {
      const elRes = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${profile.elevenLabsId}`,
        {
          method: "POST",
          headers: {
            "xi-api-key": process.env.ELEVENLABS_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: cleanText,
            model_id: "eleven_turbo_v2_5",
          }),
        }
      );
      if (elRes.ok) {
        const audioBuffer = await elRes.arrayBuffer();
        return new NextResponse(audioBuffer, {
          headers: {
            "Content-Type": "audio/mpeg",
            "X-Voice-Engine": "ElevenLabs-Turbo-v2.5",
          },
        });
      }
    }

    if (process.env.OPENAI_API_KEY) {
      const oaRes = await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "tts-1",
          voice: profile.openaiVoice,
          input: cleanText,
        }),
      });
      if (oaRes.ok) {
        const audioBuffer = await oaRes.arrayBuffer();
        return new NextResponse(audioBuffer, {
          headers: {
            "Content-Type": "audio/mpeg",
            "X-Voice-Engine": "OpenAI-Neural-TTS",
          },
        });
      }
    }

    // -------------------------------------------------------------------------
    // TIER 2: Free Zero-Key Natural Neural TTS (TikTok Conversational Neural Engine)
    // -------------------------------------------------------------------------
    try {
      const chunks = splitIntoSentences(cleanText, 220);
      const buffers = [];
      let allSucceeded = true;

      for (const chunk of chunks) {
        const ttRes = await fetch(
          "https://tiktok-tts.weilnet.workers.dev/api/generation",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: chunk,
              voice: profile.tiktokVoice,
            }),
            signal: AbortSignal.timeout(4500),
          }
        );

        if (!ttRes.ok) {
          allSucceeded = false;
          break;
        }
        const ttData = await ttRes.json();
        if (ttData?.data) {
          buffers.push(Buffer.from(ttData.data, "base64"));
        } else {
          allSucceeded = false;
          break;
        }
      }

      if (allSucceeded && buffers.length > 0) {
        const combined = Buffer.concat(buffers);
        return new NextResponse(combined, {
          headers: {
            "Content-Type": "audio/mpeg",
            "X-Voice-Engine": "Conversational-Neural-V2",
          },
        });
      }
    } catch {
      // Fall through to Tier 3
    }

    // -------------------------------------------------------------------------
    // TIER 3: Free Zero-Key StreamElements / AWS Polly Voices
    // -------------------------------------------------------------------------
    try {
      const pollyUrl = `https://api.streamelements.com/kappa/v2/speech?voice=${encodeURIComponent(
        profile.pollyVoice
      )}&text=${encodeURIComponent(cleanText)}`;

      const pollyRes = await fetch(pollyUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        signal: AbortSignal.timeout(4500),
      });

      if (pollyRes.ok) {
        const audioBuffer = await pollyRes.arrayBuffer();
        if (audioBuffer.byteLength > 500) {
          return new NextResponse(audioBuffer, {
            headers: {
              "Content-Type": "audio/mpeg",
              "X-Voice-Engine": "Polly-Voice-Stream",
            },
          });
        }
      }
    } catch {
      // Fall through to Tier 4
    }

    // -------------------------------------------------------------------------
    // TIER 4: Free Zero-Key Google Cloud Neural Voice Stream
    // -------------------------------------------------------------------------
    const gChunks = splitIntoSentences(cleanText, 180);
    const gBuffers = [];

    for (const chunk of gChunks) {
      const gUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(
        profile.googleTl
      )}&q=${encodeURIComponent(chunk)}`;

      const gRes = await fetch(gUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        signal: AbortSignal.timeout(4500),
      });

      if (gRes.ok) {
        const arr = await gRes.arrayBuffer();
        gBuffers.push(Buffer.from(arr));
      }
    }

    if (gBuffers.length > 0) {
      const combined = Buffer.concat(gBuffers);
      return new NextResponse(combined, {
        headers: {
          "Content-Type": "audio/mpeg",
          "X-Voice-Engine": "Google-Neural-Stream",
        },
      });
    }

    return NextResponse.json(
      { error: "All neural TTS tiers unavailable" },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "TTS synthesis failed" },
      { status: 500 }
    );
  }
}
