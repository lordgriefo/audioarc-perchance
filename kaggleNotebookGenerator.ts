// AudioArc -> Kaggle Free GPU Video Studio Notebook Generator (.ipynb)
// Generates a valid Jupyter Notebook (nbformat 4.5) optimized for Kaggle's free
// NVIDIA T4 x2 (32GB) and P100 (16GB) GPUs supporting LTX-Video, Wan 2.1 1.3B,
// CogVideoX-2B, AnimateDiff SD1.5, ZeroScope v2, and Stable Video Diffusion XT.

export type KaggleVideoEngineId =
  | 'ltx-video-0.9.5'
  | 'ltx-video-base'
  | 'wan2.1-1.3b'
  | 'cogvideox-2b'
  | 'animatediff-sd15'
  | 'zeroscope-v2'
  | 'svd-xt';

export type KaggleQualityPreset = 'fast_draft' | 'balanced' | 'cinematic';
export type KaggleGenerationMode = 'auto' | 't2v' | 'i2v';
export type KagglePromptSource = 'video' | 'sora' | 'image';

export interface KaggleEngineMeta {
  id: KaggleVideoEngineId;
  name: string;
  shortName: string;
  hfRepo: string;
  params: string;
  vramFit: string;
  speedEstimate: string;
  supportsT2V: boolean;
  supportsI2V: boolean;
  defaultFps: number;
  badge: string;
  badgeColor: string;
  description: string;
}

export const KAGGLE_VIDEO_ENGINES: KaggleEngineMeta[] = [
  {
    id: 'ltx-video-0.9.5',
    name: 'LTX-Video 0.9.5 (Flagship 2B)',
    shortName: 'LTX-Video 0.9.5',
    hfRepo: 'Lightricks/LTX-Video-0.9.5',
    params: '2B DiT',
    vramFit: 'T4 16GB (CPU Offload + Tiling)',
    speedEstimate: '~1.5 – 3 min / clip',
    supportsT2V: true,
    supportsI2V: true,
    defaultFps: 24,
    badge: 'RECOMMENDED',
    badgeColor: 'cyan',
    description:
      'Lightricks flagship open-source video model. Fast 24fps cinematic motion supporting BOTH Text-to-Video and Image-to-Video from your AudioArc keyframes.',
  },
  {
    id: 'ltx-video-base',
    name: 'LTX-Video Classic (2B Lightweight)',
    shortName: 'LTX-Video Base',
    hfRepo: 'Lightricks/LTX-Video',
    params: '2B DiT',
    vramFit: 'T4 16GB / P100',
    speedEstimate: '~1 – 2.5 min / clip',
    supportsT2V: true,
    supportsI2V: true,
    defaultFps: 24,
    badge: 'LTX CLASSIC',
    badgeColor: 'sky',
    description:
      'Original Lightricks LTX-Video 2B release. Rock-solid reliability on Kaggle T4/P100 with T2V and I2V support.',
  },
  {
    id: 'wan2.1-1.3b',
    name: 'Wan 2.1 T2V (1.3B Small Cinema)',
    shortName: 'Wan 2.1 1.3B',
    hfRepo: 'Wan-AI/Wan2.1-T2V-1.3B-Diffusers',
    params: '1.3B DiT',
    vramFit: 'T4 16GB (FP16 + Offload)',
    speedEstimate: '~3 – 6 min / clip',
    supportsT2V: true,
    supportsI2V: false,
    defaultFps: 16,
    badge: 'BEST SMALL',
    badgeColor: 'emerald',
    description:
      'Alibaba ultra-compact 1.3B cinema model. Punching far above its weight with rich physics and coherent 480p motion on a free T4.',
  },
  {
    id: 'cogvideox-2b',
    name: 'CogVideoX-2B (High Motion)',
    shortName: 'CogVideoX-2B',
    hfRepo: 'THUDM/CogVideoX-2b',
    params: '2B DiT',
    vramFit: 'T4 16GB (FP16 + Slicing)',
    speedEstimate: '~4 – 8 min / clip',
    supportsT2V: true,
    supportsI2V: false,
    defaultFps: 8,
    badge: 'STORYTELLER',
    badgeColor: 'violet',
    description:
      'Great prompt adherence for long narrative descriptions and dramatic camera blocking at 720x480.',
  },
  {
    id: 'animatediff-sd15',
    name: 'AnimateDiff + SD 1.5 (Ultra-Fast)',
    shortName: 'AnimateDiff SD1.5',
    hfRepo: 'guoyww/animatediff-motion-adapter-v1-5-2',
    params: '~1.2B UNet',
    vramFit: 'T4 / P100 (~6GB VRAM)',
    speedEstimate: '~15 – 30 sec / clip',
    supportsT2V: true,
    supportsI2V: false,
    defaultFps: 8,
    badge: 'ULTRA FAST',
    badgeColor: 'amber',
    description:
      'Smallest & fastest engine. Ideal for rapid full-song drafts, trippy music videos, and stylized 512x384 / 512x512 sequences.',
  },
  {
    id: 'zeroscope-v2',
    name: 'ZeroScope v2 576w (Tiny Grindhouse)',
    shortName: 'ZeroScope v2',
    hfRepo: 'cerspense/zeroscope_v2_576w',
    params: '1.7B UNet',
    vramFit: 'T4 / P100 (~7GB VRAM)',
    speedEstimate: '~20 – 40 sec / clip',
    supportsT2V: true,
    supportsI2V: false,
    defaultFps: 8,
    badge: 'TINY & LO-FI',
    badgeColor: 'pink',
    description:
      'Classic tiny open-source video model. Blazing fast renders with a gritty analog VHS / dreamlike aesthetic.',
  },
  {
    id: 'svd-xt',
    name: 'Stable Video Diffusion XT (Image-to-Video)',
    shortName: 'SVD-XT (I2V)',
    hfRepo: 'stabilityai/stable-video-diffusion-img2vid-xt',
    params: '1.5B UNet',
    vramFit: 'T4 16GB (FP16 + Offload)',
    speedEstimate: '~1 – 2 min / clip',
    supportsT2V: false,
    supportsI2V: true,
    defaultFps: 7,
    badge: 'KEYFRAME I2V',
    badgeColor: 'orange',
    description:
      'Pure Image-to-Video animator. Brings your AudioArc storyboard keyframes to life (auto-generates starter frames if none uploaded).',
  },
];

export interface KaggleSceneInput {
  sceneNumber: number;
  id?: string;
  groupName?: string;
  startTime?: string;
  endTime?: string;
  duration: number;
  lyric?: string;
  description?: string;
  cameraMovement?: string;
  transitionIn?: string;
  transitionOut?: string;
  imagePrompt: string;
  videoPrompt: string;
  soraPrompt: string;
  imageFilename?: string;
}

export interface KaggleNotebookOptions {
  projectName?: string;
  narrative?: string;
  styleName?: string;
  audioFileName?: string;
  characters?: Array<{ name: string; description: string }>;
  scenes: KaggleSceneInput[];
  engine?: KaggleVideoEngineId;
  qualityPreset?: KaggleQualityPreset;
  generationMode?: KaggleGenerationMode;
  promptSource?: KagglePromptSource;
  startScene?: number;
  endScene?: number;
  seed?: number;
  enableCrossfade?: boolean;
  useDualGpu?: boolean;
}

interface NotebookCell {
  cell_type: 'markdown' | 'code';
  metadata: Record<string, unknown>;
  source: string[];
  execution_count?: null;
  outputs?: unknown[];
}

function toLines(text: string): string[] {
  const normalized = text.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  return lines.map((line, idx) => (idx < lines.length - 1 ? `${line}\n` : line));
}

function mdCell(text: string): NotebookCell {
  return {
    cell_type: 'markdown',
    metadata: {},
    source: toLines(text.trim()),
  };
}

function codeCell(code: string): NotebookCell {
  return {
    cell_type: 'code',
    metadata: {},
    execution_count: null,
    outputs: [],
    source: toLines(code.trim()),
  };
}

export function buildKaggleNotebookJson(options: KaggleNotebookOptions): string {
  const projectName = (options.projectName || 'AudioArc_Project').trim() || 'AudioArc_Project';
  const styleName = options.styleName || 'Cinematic 35mm Film';
  const engine: KaggleVideoEngineId = options.engine || 'ltx-video-0.9.5';
  const qualityPreset: KaggleQualityPreset = options.qualityPreset || 'balanced';
  const generationMode: KaggleGenerationMode = options.generationMode || 'auto';
  const promptSource: KagglePromptSource = options.promptSource || 'video';
  const totalScenes = options.scenes.length;
  const startScene = Math.max(1, options.startScene || 1);
  const endScene = totalScenes > 0 ? Math.min(totalScenes, options.endScene || totalScenes) : 0;
  const seed = options.seed ?? 42;
  const enableCrossfade = options.enableCrossfade ?? true;
  const useDualGpu = options.useDualGpu ?? false;

  const projectPayload = {
    source: 'AudioArc Perchance Edition -> Kaggle Free GPU Video Studio',
    version: '2.0',
    projectName,
    styleName,
    narrative: options.narrative || '',
    audioFileName: options.audioFileName || '',
    characters: options.characters || [],
    scenes:
      options.scenes.length > 0
        ? options.scenes
        : [
            {
              sceneNumber: 1,
              groupName: 'Opening',
              startTime: '00:00',
              endTime: '00:05',
              duration: 5,
              lyric: 'Sample AudioArc opening shot (replace with your exported project)',
              description: 'Slow cinematic dolly through a neon-lit rain-soaked alley at night.',
              cameraMovement: 'Slow Dolly In',
              transitionIn: 'fade',
              transitionOut: 'crossfade',
              imagePrompt:
                'Cinematic 35mm film still of a lone traveler walking down a rain-slicked neon alleyway at midnight, glowing cyan and magenta reflections on wet asphalt, volumetric mist, anamorphic lens flare, Kodak Vision3 500T grain',
              videoPrompt:
                'Slow cinematic dolly forward down a rain-slicked neon alleyway at midnight as a lone traveler walks through drifting volumetric mist, shimmering cyan reflections on wet cobblestones, subtle raindrop ripples, 35mm film grain',
              soraPrompt:
                'Cinematic 35mm film shot moving smoothly forward down a rainy cyberpunk alley at midnight. A lone figure in a weathered coat walks away from the camera while neon signs flicker and reflect in puddles. Natural lifelike motion, authentic film grain, atmospheric depth.',
              imageFilename: 'scene_01.png',
            },
            {
              sceneNumber: 2,
              groupName: 'Verse 1',
              startTime: '00:05',
              endTime: '00:10',
              duration: 5,
              lyric: 'Sample second scene — upload your AudioArc Project ZIP to load all your own scenes',
              description: 'Close-up silhouette looking up at a glowing vintage theater marquee.',
              cameraMovement: 'Tilt Up',
              transitionIn: 'crossfade',
              transitionOut: 'fade',
              imagePrompt:
                'Dramatic low-angle close-up of a silhouette looking upward at a glowing retro drive-in theater marquee under a starry indigo desert sky, warm amber tungsten bulbs, shallow depth of field, 35mm anamorphic optics',
              videoPrompt:
                'Smooth upward camera tilt from a dark silhouette to a glowing vintage drive-in theater marquee humming with warm tungsten bulbs under a deep starry sky, gentle atmospheric haze drifting past the lights',
              soraPrompt:
                'Smooth cinematic tilt-up from a traveler silhouette to an illuminated retro theater marquee in the desert night. Warm incandescent bulbs shimmer softly while dust motes float in the projector beam. Kodak 35mm film aesthetic.',
              imageFilename: 'scene_02.png',
            },
          ],
  };

  // Safely embed JSON into Python triple-quoted raw/escaped string
  const embeddedJson = JSON.stringify(projectPayload, null, 2)
    .replace(/\\/g, '\\\\')
    .replace(/"""/g, '\\"\\"\\"');

  const cells: NotebookCell[] = [
    mdCell(`# 🎬 AudioArc → Kaggle Free GPU Video Studio
### Project: **${projectName}** | Style: *${styleName}* | Scenes Loaded: **${projectPayload.scenes.length}**

Turn your **AudioArc (Perchance Edition)** storyboard into real AI-generated video clips & a stitched master music video using **Kaggle's FREE Super GPUs (30 hours/week of NVIDIA T4 x2 or P100!)**.

---

### ⚡ 60-Second Kaggle Setup Checklist (DO THIS FIRST!)
1. In the **right-hand Kaggle Settings sidebar**:
   - **Accelerator** → choose **\`GPU T4 x2\`** *(recommended — 32GB total VRAM!)* or **\`GPU P100\`**.
   - **Internet** → toggle **ON** *(required to download Hugging Face models)*.
2. *(Optional — for your AudioArc keyframes & song audio)*:
   - Click **"+ Add Input"** → **Upload** → drop your AudioArc **\`project_bundle.zip\`** (or \`project_data.json\`) and/or your **\`.mp3\` / \`.wav\` audio track**.
   - **Already baked in!** Your AudioArc prompts are already embedded in Cell 4 below — you only need to upload a ZIP if you want to animate your generated **keyframe images (I2V)** or mux your **audio song** into the final MP4!
3. Pick your video model in **Cell 3** (default: **\`${engine}\`**) and click **▶ Run All**!

---

### 🤖 Built-In Open-Source Video Engines (All T4 16GB Friendly!)
| Engine ID | Model | Size | Mode | Speed on T4 | Best For |
|---|---|---|---|---|---|
| \`ltx-video-0.9.5\` | **Lightricks LTX-Video 0.9.5** | 2B | T2V + I2V | ~1.5–3 min/clip | **Flagship** — fast 24fps cinema & keyframe animation |
| \`ltx-video-base\` | **Lightricks LTX-Video Classic** | 2B | T2V + I2V | ~1–2.5 min/clip | Classic ultra-reliable LTX 2B fallback |
| \`wan2.1-1.3b\` | **Alibaba Wan 2.1 T2V 1.3B** | 1.3B | T2V | ~3–6 min/clip | **Best Small Model** — gorgeous 480p cinema physics |
| \`cogvideox-2b\` | **THUDM CogVideoX-2B** | 2B | T2V | ~4–8 min/clip | Rich storytelling & dramatic camera motion |
| \`animatediff-sd15\` | **AnimateDiff + RealisticVision SD1.5** | ~1.2B | T2V | **~15–30 sec/clip** | **Ultra-Fast** full-song prototyping & stylized MVs |
| \`zeroscope-v2\` | **ZeroScope v2 576w** | 1.7B | T2V | **~20–40 sec/clip** | Tiny, blazing-fast lo-fi / analog grindhouse visuals |
| \`svd-xt\` | **Stable Video Diffusion XT** | 1.5B | I2V | ~1–2 min/clip | Pure keyframe-to-video animator (auto-creates frames if needed) |`),

    mdCell(`## Step 1 — Check Kaggle GPU Hardware & Disk Space`),

    codeCell(`import os, shutil, torch

print("=== AudioArc Kaggle GPU Diagnostics ===")
cuda_ok = torch.cuda.is_available()
gpu_count = torch.cuda.device_count() if cuda_ok else 0

if not cuda_ok:
    raise RuntimeError(
        "NO GPU DETECTED! In the Kaggle right sidebar -> Settings -> Accelerator, "
        "select 'GPU T4 x2' (or 'GPU P100') and turn 'Internet' ON, then re-run."
    )

for idx in range(gpu_count):
    props = torch.cuda.get_device_properties(idx)
    vram_gb = props.total_memory / (1024 ** 3)
    print(f"GPU {idx}: {props.name} | {vram_gb:.1f} GB VRAM | Compute {props.major}.{props.minor}")

total, used, free = shutil.disk_usage("/kaggle/working" if os.path.exists("/kaggle/working") else ".")
print(f"Working Disk Free: {free / (1024 ** 3):.1f} GB")
print(f"PyTorch: {torch.__version__} | CUDA: {torch.version.cuda}")
print("Ready to roll!")`),

    mdCell(`## Step 2 — Install Latest Video Diffusion Libraries
Installs modern \`diffusers\`, \`transformers\`, \`accelerate\`, and \`imageio-ffmpeg\` without clobbering Kaggle's CUDA PyTorch build.`),

    codeCell(`%%capture
!pip install -q --upgrade "diffusers>=0.32.2" "transformers>=4.48.0" "accelerate>=1.2.0" \\
    "sentencepiece" "protobuf" "ftfy" "einops" "imageio" "imageio-ffmpeg" "av" "pillow" "tqdm"`),

    codeCell(`import diffusers, transformers, accelerate
print(f"diffusers    : {diffusers.__version__}")
print(f"transformers : {transformers.__version__}")
print(f"accelerate   : {accelerate.__version__}")`),

    mdCell(`## Step 3 — Studio Configuration Panel
Change **\`MODEL_ENGINE\`** anytime to switch between **LTX-Video** and the **smaller/faster open-source models**!
- Tip: Start with \`QUALITY_PRESET = "fast_draft"\` or \`MODEL_ENGINE = "animatediff-sd15"\` to preview your whole video in minutes, then switch to \`"ltx-video-0.9.5"\` or \`"wan2.1-1.3b"\` for hero shots!
- Resume-friendly: Already rendered scenes in \`/kaggle/working/audioarc_out/scenes/\` are automatically skipped unless \`OVERWRITE_EXISTING = True\`.`),

    codeCell(`# ==============================================================================
# AUDIOARC KAGGLE STUDIO SETTINGS — EDIT THESE!
# ==============================================================================

# Choose your video engine:
#   "ltx-video-0.9.5"  -> Flagship Lightricks LTX-Video 0.9.5 (2B, T2V + I2V, 24fps)
#   "ltx-video-base"   -> Classic Lightricks LTX-Video (2B, T2V + I2V, 24fps)
#   "wan2.1-1.3b"      -> Alibaba Wan 2.1 T2V 1.3B (Small cinema powerhouse, 16fps)
#   "cogvideox-2b"     -> THUDM CogVideoX-2B (Rich narrative motion, 8fps)
#   "animatediff-sd15" -> AnimateDiff + SD 1.5 (ULTRA-FAST ~20s/clip, 8fps)
#   "zeroscope-v2"     -> ZeroScope v2 576w (Tiny fast analog/lo-fi, 8fps)
#   "svd-xt"           -> Stable Video Diffusion XT (Pure Image-to-Video, 7fps)
MODEL_ENGINE = ${JSON.stringify(engine)}

# Generation mode:
#   "auto" -> Uses Image-to-Video (I2V) if a scene keyframe image is found & engine supports I2V, else Text-to-Video
#   "t2v"  -> Force Text-to-Video from your AudioArc prompts
#   "i2v"  -> Force Image-to-Video (auto-generates starter keyframe via SD1.5 if no image uploaded!)
GENERATION_MODE = ${JSON.stringify(generationMode)}

# Quality / Speed Preset:
#   "fast_draft" -> Lower resolution & fewer steps (2x-3x faster, great for testing!)
#   "balanced"   -> Sweet spot for Kaggle T4 16GB VRAM
#   "cinematic"  -> Higher resolution & more steps (slower, best quality)
QUALITY_PRESET = ${JSON.stringify(qualityPreset)}

# Which AudioArc prompt column to feed the video model:
#   "video" -> Camera-focused video motion prompt
#   "sora"  -> Rich cinematic Sora/Veo prompt
#   "image" -> Master visual image prompt
PROMPT_SOURCE = ${JSON.stringify(promptSource)}

# Scene range (1-indexed, inclusive). Set END_SCENE = 0 to render ALL scenes.
START_SCENE = ${startScene}
END_SCENE = ${endScene}

# Negative prompt applied to T2V / LTX / Wan / AnimateDiff
NEGATIVE_PROMPT = (
    "worst quality, low quality, blurry, jittery, distorted faces, watermark, text overlay, "
    "static freeze frame, deformed anatomy, flickering artifacts, overexposed"
)

# Reproducibility & Output Assembly
BASE_SEED = ${seed}
OVERWRITE_EXISTING = False
ENABLE_CROSSFADE = ${enableCrossfade ? 'True' : 'False'}
CROSSFADE_SECONDS = 0.35
MATCH_AUDIOARC_TIMING = True     # Stretch/trim each rendered clip to match AudioArc scene duration
TARGET_OUTPUT_WIDTH = 832        # Final stitched master MP4 width
TARGET_OUTPUT_HEIGHT = 480       # Final stitched master MP4 height
TARGET_OUTPUT_FPS = 24           # Final stitched master MP4 fps
USE_DUAL_GPU_INFO = ${useDualGpu ? 'True' : 'False'}

# Optional: Hugging Face token ONLY if using a gated model (not required for any built-in model above)
HF_TOKEN = os.environ.get("HF_TOKEN", None)

WORK_DIR = "/kaggle/working/audioarc_out" if os.path.exists("/kaggle/working") else "./audioarc_out"
SCENES_DIR = os.path.join(WORK_DIR, "scenes")
KEYFRAMES_DIR = os.path.join(WORK_DIR, "keyframes")
os.makedirs(SCENES_DIR, exist_ok=True)
os.makedirs(KEYFRAMES_DIR, exist_ok=True)

print(f"Engine: {MODEL_ENGINE} | Mode: {GENERATION_MODE} | Preset: {QUALITY_PRESET}")
print(f"Output folder: {WORK_DIR}")`),

    mdCell(`## Step 4 — Load AudioArc Storyboard, Keyframes & Audio Track
This cell automatically:
1. Uses your **embedded AudioArc storyboard** baked into this notebook.
2. **OR** if you uploaded an AudioArc **\`project_bundle.zip\`** or **\`project_data.json\`** via Kaggle **+ Add Input**, automatically loads that instead (including any exported **\`images/\`** keyframes!).
3. Auto-detects any uploaded **\`.mp3\`, \`.wav\`, \`.m4a\`, or \`.ogg\`** song track inside \`/kaggle/input/\` so Step 7 can mux your music straight into the final video!`),

    codeCell(`import glob, json, zipfile
from pathlib import Path

EMBEDDED_PROJECT_JSON = r"""${embeddedJson}"""

def discover_kaggle_inputs():
    search_roots = ["/kaggle/input", "."]
    found_zip = None
    found_json = None
    found_audio = None
    found_images = {}

    for root in search_roots:
        if not os.path.exists(root):
            continue
        for dirpath, _, filenames in os.walk(root):
            # Ignore our own output folder
            if os.path.abspath(dirpath).startswith(os.path.abspath(WORK_DIR)):
                continue
            for fn in filenames:
                low = fn.lower()
                full = os.path.join(dirpath, fn)
                if low.endswith(".zip") and ("kaggle" in low or "project" in low or "audioarc" in low or "render" in low) and found_zip is None:
                    found_zip = full
                elif low == "project_data.json" and found_json is None:
                    found_json = full
                elif low.endswith((".mp3", ".wav", ".m4a", ".ogg", ".flac")) and found_audio is None:
                    found_audio = full
                elif low.endswith((".png", ".jpg", ".jpeg", ".webp")):
                    found_images[fn] = full
                    found_images[low] = full
    return found_zip, found_json, found_audio, found_images

project_data = json.loads(EMBEDDED_PROJECT_JSON)
found_zip, found_json, AUDIO_PATH, KEYFRAME_MAP = discover_kaggle_inputs()

if found_zip:
    print(f"📦 Detected uploaded AudioArc Project ZIP: {found_zip}")
    extract_dir = os.path.join(WORK_DIR, "imported_zip")
    os.makedirs(extract_dir, exist_ok=True)
    with zipfile.ZipFile(found_zip, "r") as zf:
        zf.extractall(extract_dir)
    zip_json = os.path.join(extract_dir, "project_data.json")
    if os.path.exists(zip_json):
        with open(zip_json, "r", encoding="utf-8") as f:
            raw = json.load(f)
        # Normalize AudioArc project_data.json schema -> scenes list
        raw_sb = raw.get("storyboard") or raw.get("scenes") or []
        normalized_scenes = []
        for idx, s in enumerate(raw_sb):
            vprompts = s.get("videoPrompts") or []
            normalized_scenes.append({
                "sceneNumber": s.get("sceneNumber", idx + 1),
                "groupName": s.get("groupName", f"Scene {idx + 1}"),
                "startTime": s.get("startTime", ""),
                "endTime": s.get("endTime", ""),
                "duration": float(s.get("duration") or 5),
                "lyric": s.get("lyric", ""),
                "description": s.get("description", ""),
                "cameraMovement": s.get("cameraMovement", ""),
                "transitionIn": s.get("transitionIn", "cut"),
                "transitionOut": s.get("transitionOut", "cut"),
                "imagePrompt": s.get("imagePrompt", ""),
                "videoPrompt": s.get("videoPrompt") or (vprompts[1] if len(vprompts) > 1 else (vprompts[0] if vprompts else s.get("soraPrompt", s.get("imagePrompt", "")))),
                "soraPrompt": s.get("soraPrompt") or s.get("imagePrompt", ""),
                "imageFilename": s.get("imageFilename", f"scene_{idx+1:02d}.png"),
            })
        if normalized_scenes:
            project_data["projectName"] = raw.get("projectName", project_data["projectName"])
            project_data["scenes"] = normalized_scenes
    # Index extracted images and any bundled audio track inside the ZIP
    for zdp, _, zfns in os.walk(extract_dir):
        for fn in zfns:
            low = fn.lower()
            full = os.path.join(zdp, fn)
            if low.endswith((".png", ".jpg", ".jpeg", ".webp")):
                KEYFRAME_MAP[fn] = full
                KEYFRAME_MAP[low] = full
            elif low.endswith((".mp3", ".wav", ".m4a", ".ogg", ".flac")) and AUDIO_PATH is None:
                AUDIO_PATH = full
elif found_json:
    print(f"📄 Detected uploaded project_data.json: {found_json}")
    with open(found_json, "r", encoding="utf-8") as f:
        raw = json.load(f)
    raw_sb = raw.get("storyboard") or raw.get("scenes") or []
    if raw_sb:
        project_data["scenes"] = [
            {
                "sceneNumber": s.get("sceneNumber", idx + 1),
                "groupName": s.get("groupName", f"Scene {idx + 1}"),
                "startTime": s.get("startTime", ""),
                "endTime": s.get("endTime", ""),
                "duration": float(s.get("duration") or 5),
                "lyric": s.get("lyric", ""),
                "description": s.get("description", ""),
                "cameraMovement": s.get("cameraMovement", ""),
                "imagePrompt": s.get("imagePrompt", ""),
                "videoPrompt": s.get("videoPrompt") or (s.get("videoPrompts", [""])[0] if isinstance(s.get("videoPrompts"), list) else ""),
                "soraPrompt": s.get("soraPrompt", ""),
                "imageFilename": s.get("imageFilename", f"scene_{idx+1:02d}.png"),
            }
            for idx, s in enumerate(raw_sb)
        ]

SCENES = project_data["scenes"]
PROJECT_TITLE = project_data.get("projectName", "AudioArc_Project")

s_idx = max(0, START_SCENE - 1)
e_idx = len(SCENES) if END_SCENE <= 0 else min(len(SCENES), END_SCENE)
SELECTED_SCENES = SCENES[s_idx:e_idx]

print(f"\\n🎬 Project: {PROJECT_TITLE}")
print(f"🎞️ Total Scenes: {len(SCENES)} | Queued to Render: {len(SELECTED_SCENES)} (Scenes {s_idx+1} to {e_idx})")
print(f"🖼️ Keyframe Images Found: {len(set(KEYFRAME_MAP.values()))}")
print(f"🎵 Audio Track Detected: {AUDIO_PATH or 'None (silent master MP4 unless you add an .mp3/.wav input)'}\\n")

for sc in SELECTED_SCENES[:12]:
    cam = sc.get("cameraMovement") or "Auto"
    print(f"  Scene {sc['sceneNumber']:02d} [{sc.get('startTime','?')} - {sc.get('endTime','?')} | {sc.get('duration',5)}s] ({cam}): {str(sc.get('lyric',''))[:60]}")
if len(SELECTED_SCENES) > 12:
    print(f"  ... and {len(SELECTED_SCENES) - 12} more scenes.")`),

    mdCell(`## Step 5 — Unified Multi-Model Video Generator (LTX-Video + Smaller Open-Source Models)
Automatically configures **T4 16GB-safe memory optimizations** (CPU offloading, VAE tiling/slicing, FP16/BF16 precision, and per-scene garbage collection) so it won't crash with CUDA OOM!`),

    codeCell(`import gc, inspect, time, math
import torch
from PIL import Image
from diffusers.utils import export_to_video

# Helper: pick best prompt for each scene
def pick_scene_prompt(scene, source="video"):
    cam = scene.get("cameraMovement") or ""
    cam_suffix = f", camera movement: {cam}" if cam and cam.lower() != "none" else ""
    if source == "sora":
        base = scene.get("soraPrompt") or scene.get("videoPrompt") or scene.get("imagePrompt") or ""
    elif source == "image":
        base = scene.get("imagePrompt") or scene.get("videoPrompt") or scene.get("soraPrompt") or ""
    else:
        base = scene.get("videoPrompt") or scene.get("soraPrompt") or scene.get("imagePrompt") or ""
    return (base.strip() + cam_suffix).strip()

def find_keyframe_for_scene(scene):
    fn = scene.get("imageFilename") or ""
    if fn and fn in KEYFRAME_MAP:
        return KEYFRAME_MAP[fn]
    if fn and fn.lower() in KEYFRAME_MAP:
        return KEYFRAME_MAP[fn.lower()]
    num = int(scene.get("sceneNumber", 1))
    for cand in [f"scene_{num:02d}.png", f"scene_{num}.png", f"scene_{num:02d}.jpg", f"scene_{num}.jpg"]:
        if cand in KEYFRAME_MAP:
            return KEYFRAME_MAP[cand]
    return None

def get_preset_params(engine, preset):
    # Carefully tuned dimensions & frame counts for Kaggle T4 16GB VRAM
    table = {
        "ltx-video-0.9.5": {
            "fast_draft": dict(width=512, height=320, num_frames=49, steps=20, guidance=3.5, fps=24),
            "balanced":   dict(width=704, height=480, num_frames=65, steps=30, guidance=3.5, fps=24),
            "cinematic":  dict(width=768, height=512, num_frames=81, steps=40, guidance=4.0, fps=24),
        },
        "ltx-video-base": {
            "fast_draft": dict(width=512, height=320, num_frames=49, steps=20, guidance=3.5, fps=24),
            "balanced":   dict(width=704, height=480, num_frames=65, steps=30, guidance=3.5, fps=24),
            "cinematic":  dict(width=768, height=512, num_frames=81, steps=40, guidance=4.0, fps=24),
        },
        "wan2.1-1.3b": {
            "fast_draft": dict(width=640, height=368, num_frames=33, steps=20, guidance=5.0, fps=16),
            "balanced":   dict(width=832, height=480, num_frames=41, steps=30, guidance=5.0, fps=16),
            "cinematic":  dict(width=832, height=480, num_frames=65, steps=40, guidance=5.0, fps=16),
        },
        "cogvideox-2b": {
            "fast_draft": dict(width=720, height=480, num_frames=25, steps=25, guidance=6.0, fps=8),
            "balanced":   dict(width=720, height=480, num_frames=41, steps=35, guidance=6.0, fps=8),
            "cinematic":  dict(width=720, height=480, num_frames=49, steps=50, guidance=6.0, fps=8),
        },
        "animatediff-sd15": {
            "fast_draft": dict(width=512, height=320, num_frames=16, steps=18, guidance=7.5, fps=8),
            "balanced":   dict(width=512, height=384, num_frames=24, steps=25, guidance=7.5, fps=8),
            "cinematic":  dict(width=576, height=384, num_frames=32, steps=32, guidance=7.5, fps=8),
        },
        "zeroscope-v2": {
            "fast_draft": dict(width=512, height=320, num_frames=16, steps=20, guidance=9.0, fps=8),
            "balanced":   dict(width=576, height=320, num_frames=24, steps=30, guidance=9.0, fps=8),
            "cinematic":  dict(width=576, height=320, num_frames=36, steps=40, guidance=9.0, fps=8),
        },
        "svd-xt": {
            "fast_draft": dict(width=576, height=320, num_frames=14, steps=18, guidance=3.0, fps=7),
            "balanced":   dict(width=768, height=448, num_frames=25, steps=25, guidance=3.0, fps=7),
            "cinematic":  dict(width=1024, height=576, num_frames=25, steps=30, guidance=3.0, fps=7),
        },
    }
    return table[engine][preset]

def generate_starter_keyframes_if_needed(scenes, width, height):
    """For I2V-only modes (e.g., SVD-XT) when user didn't upload images, rapidly synthesize starter keyframes with SD 1.5."""
    missing = [sc for sc in scenes if find_keyframe_for_scene(sc) is None]
    if not missing:
        return
    print(f"🎨 Synthesizing {len(missing)} starter keyframe(s) with lightweight SD 1.5 for I2V animation...")
    from diffusers import StableDiffusionPipeline, DPMSolverMultistepScheduler
    sd_pipe = StableDiffusionPipeline.from_pretrained(
        "SG161222/Realistic_Vision_V5.1_noVAE",
        torch_dtype=torch.float16,
        safety_checker=None,
        token=HF_TOKEN,
    )
    sd_pipe.scheduler = DPMSolverMultistepScheduler.from_config(sd_pipe.scheduler.config)
    sd_pipe.enable_model_cpu_offload()
    sd_w = max(512, (width // 8) * 8)
    sd_h = max(320, (height // 8) * 8)
    for sc in missing:
        num = int(sc["sceneNumber"])
        out_img_path = os.path.join(KEYFRAMES_DIR, f"scene_{num:02d}.png")
        if not os.path.exists(out_img_path):
            prompt = sc.get("imagePrompt") or sc.get("videoPrompt") or "cinematic film still"
            gen = torch.Generator("cuda").manual_seed(BASE_SEED + num)
            img = sd_pipe(prompt=prompt, negative_prompt=NEGATIVE_PROMPT, width=sd_w, height=sd_h, num_inference_steps=20, generator=gen).images[0]
            img.save(out_img_path)
        KEYFRAME_MAP[f"scene_{num:02d}.png"] = out_img_path
        if sc.get("imageFilename"):
            KEYFRAME_MAP[sc["imageFilename"]] = out_img_path
    del sd_pipe
    gc.collect()
    torch.cuda.empty_cache()

def load_video_pipeline(engine, use_i2v=False):
    print(f"\\n🚀 Loading engine '{engine}' (I2V={use_i2v}) with T4 16GB memory optimizations...")
    # T4 (compute 7.5) prefers float16; newer GPUs support bfloat16 natively
    cc_major = torch.cuda.get_device_properties(0).major
    preferred_bf16 = torch.bfloat16 if cc_major >= 8 else torch.float16

    if engine in ("ltx-video-0.9.5", "ltx-video-base"):
        repo = "Lightricks/LTX-Video-0.9.5" if engine == "ltx-video-0.9.5" else "Lightricks/LTX-Video"
        from diffusers import LTXPipeline, LTXImageToVideoPipeline
        PipeCls = LTXImageToVideoPipeline if use_i2v else LTXPipeline
        # LTX runs reliably with bfloat16 compute + sequential/model CPU offload on T4
        pipe = PipeCls.from_pretrained(repo, torch_dtype=torch.bfloat16, token=HF_TOKEN)
        pipe.enable_model_cpu_offload()
        if hasattr(pipe, "vae") and hasattr(pipe.vae, "enable_tiling"):
            pipe.vae.enable_tiling()
        return pipe

    if engine == "wan2.1-1.3b":
        from diffusers import AutoencoderKLWan, WanPipeline
        repo = "Wan-AI/Wan2.1-T2V-1.3B-Diffusers"
        vae = AutoencoderKLWan.from_pretrained(repo, subfolder="vae", torch_dtype=torch.float32, token=HF_TOKEN)
        pipe = WanPipeline.from_pretrained(repo, vae=vae, torch_dtype=torch.float16, token=HF_TOKEN)
        pipe.enable_model_cpu_offload()
        return pipe

    if engine == "cogvideox-2b":
        from diffusers import CogVideoXPipeline
        pipe = CogVideoXPipeline.from_pretrained("THUDM/CogVideoX-2b", torch_dtype=torch.float16, token=HF_TOKEN)
        pipe.enable_model_cpu_offload()
        pipe.vae.enable_slicing()
        pipe.vae.enable_tiling()
        return pipe

    if engine == "animatediff-sd15":
        from diffusers import AnimateDiffPipeline, MotionAdapter, DDIMScheduler
        adapter = MotionAdapter.from_pretrained(
            "guoyww/animatediff-motion-adapter-v1-5-2", torch_dtype=torch.float16, token=HF_TOKEN
        )
        pipe = AnimateDiffPipeline.from_pretrained(
            "SG161222/Realistic_Vision_V5.1_noVAE",
            motion_adapter=adapter,
            torch_dtype=torch.float16,
            safety_checker=None,
            token=HF_TOKEN,
        )
        pipe.scheduler = DDIMScheduler.from_pretrained(
            "SG161222/Realistic_Vision_V5.1_noVAE",
            subfolder="scheduler",
            clip_sample=False,
            timestep_spacing="linspace",
            beta_schedule="linear",
            steps_offset=1,
        )
        pipe.enable_vae_slicing()
        pipe.enable_model_cpu_offload()
        return pipe

    if engine == "zeroscope-v2":
        from diffusers import DiffusionPipeline, DPMSolverMultistepScheduler
        pipe = DiffusionPipeline.from_pretrained(
            "cerspense/zeroscope_v2_576w", torch_dtype=torch.float16, token=HF_TOKEN
        )
        pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config)
        pipe.enable_model_cpu_offload()
        pipe.enable_vae_slicing()
        return pipe

    if engine == "svd-xt":
        from diffusers import StableVideoDiffusionPipeline
        pipe = StableVideoDiffusionPipeline.from_pretrained(
            "stabilityai/stable-video-diffusion-img2vid-xt",
            torch_dtype=torch.float16,
            variant="fp16",
            token=HF_TOKEN,
        )
        pipe.enable_model_cpu_offload()
        return pipe

    raise ValueError(f"Unknown MODEL_ENGINE: {engine}")

# Determine whether we will run I2V or T2V
cfg = get_preset_params(MODEL_ENGINE, QUALITY_PRESET)
engine_supports_i2v = MODEL_ENGINE in ("ltx-video-0.9.5", "ltx-video-base", "svd-xt")
any_keyframe_uploaded = any(find_keyframe_for_scene(sc) is not None for sc in SELECTED_SCENES)

USE_I2V = (
    MODEL_ENGINE == "svd-xt"
    or (GENERATION_MODE == "i2v" and engine_supports_i2v)
    or (GENERATION_MODE == "auto" and engine_supports_i2v and any_keyframe_uploaded)
)

if USE_I2V:
    generate_starter_keyframes_if_needed(SELECTED_SCENES, cfg["width"], cfg["height"])

pipe = load_video_pipeline(MODEL_ENGINE, use_i2v=USE_I2V)

print(f"\\n🎬 Starting render of {len(SELECTED_SCENES)} scenes with {MODEL_ENGINE} ({'I2V' if USE_I2V else 'T2V'}) | {cfg['width']}x{cfg['height']} @ {cfg['num_frames']} frames ({cfg['fps']}fps)")
rendered_clips = []
t_all = time.time()

for idx, scene in enumerate(SELECTED_SCENES, start=1):
    num = int(scene.get("sceneNumber", idx))
    clip_path = os.path.join(SCENES_DIR, f"scene_{num:03d}.mp4")

    if os.path.exists(clip_path) and not OVERWRITE_EXISTING:
        print(f"⏭️  [{idx}/{len(SELECTED_SCENES)}] Scene {num:02d} already exists -> skipping ({clip_path})")
        rendered_clips.append((scene, clip_path))
        continue

    prompt = pick_scene_prompt(scene, PROMPT_SOURCE)
    seed = BASE_SEED + num
    generator = torch.Generator(device="cuda").manual_seed(seed)
    t0 = time.time()
    print(f"\\n▶️  [{idx}/{len(SELECTED_SCENES)}] Rendering Scene {num:02d} ({scene.get('duration', 5)}s)...")
    print(f"    Prompt: {prompt[:160]}{'...' if len(prompt) > 160 else ''}")

    try:
        if MODEL_ENGINE in ("ltx-video-0.9.5", "ltx-video-base"):
            kwargs = dict(
                prompt=prompt,
                negative_prompt=NEGATIVE_PROMPT,
                width=cfg["width"],
                height=cfg["height"],
                num_frames=cfg["num_frames"],
                num_inference_steps=cfg["steps"],
                guidance_scale=cfg["guidance"],
                generator=generator,
            )
            call_params = inspect.signature(pipe.__call__).parameters
            if "decode_timestep" in call_params:
                kwargs["decode_timestep"] = 0.05
            if "decode_noise_scale" in call_params:
                kwargs["decode_noise_scale"] = 0.025
            if USE_I2V:
                kf_path = find_keyframe_for_scene(scene)
                img = Image.open(kf_path).convert("RGB").resize((cfg["width"], cfg["height"]))
                kwargs["image"] = img
            frames = pipe(**kwargs).frames[0]

        elif MODEL_ENGINE == "wan2.1-1.3b":
            frames = pipe(
                prompt=prompt,
                negative_prompt=NEGATIVE_PROMPT,
                height=cfg["height"],
                width=cfg["width"],
                num_frames=cfg["num_frames"],
                num_inference_steps=cfg["steps"],
                guidance_scale=cfg["guidance"],
                generator=generator,
            ).frames[0]

        elif MODEL_ENGINE == "cogvideox-2b":
            frames = pipe(
                prompt=prompt,
                num_videos_per_prompt=1,
                num_inference_steps=cfg["steps"],
                num_frames=cfg["num_frames"],
                guidance_scale=cfg["guidance"],
                generator=generator,
            ).frames[0]

        elif MODEL_ENGINE == "animatediff-sd15":
            frames = pipe(
                prompt=prompt,
                negative_prompt=NEGATIVE_PROMPT,
                width=cfg["width"],
                height=cfg["height"],
                num_frames=cfg["num_frames"],
                num_inference_steps=cfg["steps"],
                guidance_scale=cfg["guidance"],
                generator=generator,
            ).frames[0]

        elif MODEL_ENGINE == "zeroscope-v2":
            frames = pipe(
                prompt=prompt,
                negative_prompt=NEGATIVE_PROMPT,
                width=cfg["width"],
                height=cfg["height"],
                num_frames=cfg["num_frames"],
                num_inference_steps=cfg["steps"],
                guidance_scale=cfg["guidance"],
                generator=generator,
            ).frames[0]

        elif MODEL_ENGINE == "svd-xt":
            kf_path = find_keyframe_for_scene(scene)
            img = Image.open(kf_path).convert("RGB").resize((cfg["width"], cfg["height"]))
            frames = pipe(
                img,
                decode_chunk_size=4,
                num_frames=cfg["num_frames"],
                num_inference_steps=cfg["steps"],
                motion_bucket_id=127,
                noise_aug_strength=0.05,
                generator=generator,
            ).frames[0]

        export_to_video(frames, clip_path, fps=cfg["fps"])
        elapsed = time.time() - t0
        print(f"✅  Scene {num:02d} saved in {elapsed:.1f}s -> {clip_path}")
        rendered_clips.append((scene, clip_path))

    except RuntimeError as err:
        print(f"⚠️  Scene {num:02d} hit a runtime error: {err}")
        print("    Tip: Try QUALITY_PRESET = 'fast_draft' or a smaller engine like 'animatediff-sd15' / 'zeroscope-v2'.")
    finally:
        gc.collect()
        torch.cuda.empty_cache()

# Release VRAM after batch render
del pipe
gc.collect()
torch.cuda.empty_cache()
print(f"\\n🏁 Batch complete! {len(rendered_clips)}/{len(SELECTED_SCENES)} scene clips ready in {(time.time()-t_all)/60:.1f} min.")`),

    mdCell(`## Step 6 — Preview Rendered Clips Inline`),

    codeCell(`from IPython.display import HTML, display
import base64

def show_mp4(path, label="", width=480):
    with open(path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    display(HTML(f"""
    <div style="display:inline-block;margin:8px;background:#111;padding:8px;border-radius:10px;border:1px solid #333;">
      <div style="color:#38bdf8;font-family:monospace;font-size:12px;margin-bottom:4px;">{label}</div>
      <video width="{width}" controls loop muted playsinline style="border-radius:6px;">
        <source src="data:video/mp4;base64,{b64}" type="video/mp4">
      </video>
    </div>
    """))

for scene, clip_path in rendered_clips[:6]:
    show_mp4(clip_path, f"Scene {scene['sceneNumber']:02d} ({scene.get('duration',5)}s) — {str(scene.get('lyric',''))[:45]}")`),

    mdCell(`## Step 7 — Stitch Master Music Video (FFmpeg) + Downloadable ZIP Bundle
Automatically:
- Scales & pads every scene cleanly to **\`TARGET_OUTPUT_WIDTH x TARGET_OUTPUT_HEIGHT\`** @ **\`TARGET_OUTPUT_FPS\`**
- Smoothly stretches/retimes each clip to match its exact **AudioArc storyboard duration**
- Muxes your uploaded **\`.mp3\` / \`.wav\` audio track** (if present)
- Exports **\`AudioArc_Final_Master.mp4\`** and **\`AudioArc_Rendered_Scenes.zip\`** in \`/kaggle/working/audioarc_out/\` (visible in Kaggle's right-hand **Output** panel!)`),

    codeCell(`import subprocess, shutil, zipfile

safe_name = "".join(c if c.isalnum() or c in ("-", "_") else "_" for c in PROJECT_TITLE).strip("_") or "AudioArc_Project"
NORM_DIR = os.path.join(WORK_DIR, "normalized")
os.makedirs(NORM_DIR, exist_ok=True)

def probe_duration(path):
    cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out) if out else 3.0

norm_paths = []
for scene, clip_path in rendered_clips:
    num = int(scene["sceneNumber"])
    target_dur = max(1.0, float(scene.get("duration") or 5.0))
    actual_dur = max(0.5, probe_duration(clip_path))
    norm_path = os.path.join(NORM_DIR, f"norm_{num:03d}.mp4")

    # Compute smooth speed multiplier (capped between 0.35x and 2.0x to avoid extreme stutter)
    if MATCH_AUDIOARC_TIMING:
        pts_factor = min(2.8, max(0.5, target_dur / actual_dur))
    else:
        pts_factor = 1.0

    vf = (
        f"setpts={pts_factor:.4f}*PTS,"
        f"scale={TARGET_OUTPUT_WIDTH}:{TARGET_OUTPUT_HEIGHT}:force_original_aspect_ratio=decrease,"
        f"pad={TARGET_OUTPUT_WIDTH}:{TARGET_OUTPUT_HEIGHT}:(ow-iw)/2:(oh-ih)/2:black,"
        f"fps={TARGET_OUTPUT_FPS},format=yuv420p"
    )
    cmd = [
        "ffmpeg", "-y", "-i", clip_path,
        "-vf", vf,
        "-t", f"{target_dur:.2f}" if MATCH_AUDIOARC_TIMING else f"{actual_dur:.2f}",
        "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-an",
        norm_path,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    norm_paths.append((norm_path, target_dur))

master_silent = os.path.join(WORK_DIR, f"{safe_name}_silent.mp4")
master_final = os.path.join(WORK_DIR, f"{safe_name}_Final_Master.mp4")

if len(norm_paths) == 1:
    shutil.copyfile(norm_paths[0][0], master_silent)
elif len(norm_paths) > 1:
    if ENABLE_CROSSFADE and len(norm_paths) <= 25:
        # Build ffmpeg xfade filtergraph
        inputs = []
        for p, _ in norm_paths:
            inputs.extend(["-i", p])
        filters = []
        offset = 0.0
        prev_label = "[0:v]"
        for i in range(1, len(norm_paths)):
            prev_dur = probe_duration(norm_paths[i - 1][0])
            fade_d = min(CROSSFADE_SECONDS, prev_dur * 0.35)
            offset += max(0.1, prev_dur - fade_d)
            out_label = f"[v{i}]" if i < len(norm_paths) - 1 else "[vout]"
            filters.append(f"{prev_label}[{i}:v]xfade=transition=fade:duration={fade_d:.3f}:offset={offset:.3f}{out_label}")
            prev_label = out_label
        cmd = [
            "ffmpeg", "-y", *inputs,
            "-filter_complex", ";".join(filters),
            "-map", "[vout]",
            "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            master_silent,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        concat_txt = os.path.join(WORK_DIR, "concat_list.txt")
        with open(concat_txt, "w", encoding="utf-8") as f:
            for p, _ in norm_paths:
                f.write(f"file '{os.path.abspath(p)}'\\n")
        cmd = [
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_txt,
            "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            master_silent,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Mux audio track if one was uploaded to Kaggle Input
if norm_paths:
    if AUDIO_PATH and os.path.exists(AUDIO_PATH):
        print(f"🎵 Muxing soundtrack: {AUDIO_PATH}")
        cmd = [
            "ffmpeg", "-y",
            "-i", master_silent,
            "-i", AUDIO_PATH,
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
            master_final,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        shutil.copyfile(master_silent, master_final)

    # Create downloadable ZIP of all individual scene clips + master
    zip_out = os.path.join(WORK_DIR, f"{safe_name}_Rendered_Scenes.zip")
    with zipfile.ZipFile(zip_out, "w", zipfile.ZIP_DEFLATED) as zf:
        for _, cp in rendered_clips:
            zf.write(cp, arcname=os.path.join("scenes", os.path.basename(cp)))
        zf.write(master_final, arcname=os.path.basename(master_final))

    print("\\n🎉 MASTER VIDEO & ZIP READY FOR DOWNLOAD!")
    print(f"   🎞️ Master MP4 : {master_final}")
    print(f"   📦 Clips ZIP  : {zip_out}")
    print("   👉 Download from Kaggle's right-hand Output panel (or bring into Strangelet KinetiCUT / Stitch!).")
    show_mp4(master_final, f"🎬 FINAL MASTER: {os.path.basename(master_final)}", width=640)
else:
    print("No rendered clips available to stitch yet.")`),
  ];

  const notebook = {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      kernelspec: {
        display_name: 'Python 3',
        language: 'python',
        name: 'python3',
      },
      language_info: {
        name: 'python',
        version: '3.10.12',
      },
      kaggle: {
        accelerator: 'nvidiaTeslaT4',
        dataSources: [],
        isInternetEnabled: true,
        language: 'python',
        sourceType: 'notebook',
        isGpuEnabled: true,
      },
      audioarc: {
        projectName,
        engine,
        qualityPreset,
        sceneCount: projectPayload.scenes.length,
        generatedBy: 'AudioArc Perchance Edition',
      },
    },
    cells,
  };

  return JSON.stringify(notebook, null, 2);
}

export function getKaggleGuideText(projectName = 'AudioArc_Project'): string {
  return `================================================================================
AUDIOARC -> KAGGLE FREE GPU VIDEO STUDIO GUIDE
Project: ${projectName}
================================================================================

Kaggle gives every user 30 HOURS/WEEK of FREE super GPUs (2x NVIDIA T4 16GB or P100)!
Your AudioArc storyboard can be rendered directly on Kaggle using open-source AI video
models — completely free, no local GPU required.

INCLUDED OPEN-SOURCE VIDEO ENGINES:
  1. ltx-video-0.9.5   — Lightricks LTX-Video 0.9.5 (2B) [Flagship! T2V + I2V, 24fps]
  2. ltx-video-base    — Lightricks LTX-Video Classic (2B) [T2V + I2V, 24fps]
  3. wan2.1-1.3b       — Alibaba Wan 2.1 T2V 1.3B [Best Small Cinema Model, 16fps]
  4. cogvideox-2b      — THUDM CogVideoX-2B [High Motion Storyteller, 8fps]
  5. animatediff-sd15  — AnimateDiff + SD 1.5 [Ultra-Fast ~20s/clip, 8fps]
  6. zeroscope-v2      — ZeroScope v2 576w [Tiny Fast Analog/Lo-Fi, 8fps]
  7. svd-xt            — Stable Video Diffusion XT [Pure Keyframe Image-to-Video]

HOW TO RUN ON KAGGLE (4 EASY STEPS):
  1. Open https://www.kaggle.com/code and sign in (verify phone once to unlock free GPUs).
  2. Click "New Notebook" -> top menu "File" -> "Import Notebook" -> upload the
     downloaded .ipynb file (audioarc_kaggle_studio.ipynb).
  3. In the RIGHT sidebar (Notebook Options / Settings):
       • Accelerator -> GPU T4 x2 (recommended) or GPU P100
       • Internet    -> ON
     (Optional: Click "+ Add Input" -> Upload your AudioArc project_bundle.zip and/or
      your .mp3/.wav song track to animate your keyframes & mux audio automatically!)
  4. Pick your MODEL_ENGINE in Cell 3 and click "Run All"!
     Download your finished Master MP4 & individual scene clips ZIP from the Output tab.
================================================================================
`;
}
