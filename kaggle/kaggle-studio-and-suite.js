// AudioArc Perchance Drop-In Add-On: Kaggle Free Super-GPU Studio + Style Forge + Strangelet Finishing Suite
// Designed for perchance.org/audioarc (zero modifications to index.html React bundle, perchance-bridge.js, or whisper.js!)
// Install:
//   1. Upload this file to Perchance's Files panel under: src/kaggle-studio-and-suite.js
//   2. Add ONE line right after <script src="src/whisper.js"></script> in Perchance's HTML panel:
//        <script src="src/kaggle-studio-and-suite.js"></script>

(function () {
  if (window.__audioArcKaggleSuite) return;
  window.__audioArcKaggleSuite = true;

  var ENGINES = [
    {
      id: 'ltx-video-0.9.5',
      name: 'LTX-Video 0.9.5 (Flagship 2B)',
      shortName: 'LTX-Video 0.9.5',
      params: '2B DiT',
      speed: '~1.5–3 min / clip',
      modes: 'T2V + I2V',
      badge: 'RECOMMENDED',
      badgeBg: 'rgba(6,182,212,0.2)',
      badgeFg: '#67e8f9',
      desc: 'Lightricks flagship open-source video model. Fast 24fps cinematic motion supporting BOTH Text-to-Video and Image-to-Video from AudioArc keyframes.'
    },
    {
      id: 'ltx-video-base',
      name: 'LTX-Video Classic (2B Lightweight)',
      shortName: 'LTX-Video Base',
      params: '2B DiT',
      speed: '~1–2.5 min / clip',
      modes: 'T2V + I2V',
      badge: 'LTX CLASSIC',
      badgeBg: 'rgba(14,165,233,0.2)',
      badgeFg: '#7dd3fc',
      desc: 'Original Lightricks LTX-Video 2B release. Rock-solid reliability on Kaggle T4/P100 with T2V and I2V support.'
    },
    {
      id: 'wan2.1-1.3b',
      name: 'Wan 2.1 T2V (1.3B Small Cinema)',
      shortName: 'Wan 2.1 1.3B',
      params: '1.3B DiT',
      speed: '~3–6 min / clip',
      modes: 'Text-to-Video',
      badge: 'BEST SMALL',
      badgeBg: 'rgba(16,185,129,0.2)',
      badgeFg: '#6ee7b7',
      desc: 'Alibaba ultra-compact 1.3B cinema model. Rich physics and coherent 480p motion on a free Kaggle T4.'
    },
    {
      id: 'cogvideox-2b',
      name: 'CogVideoX-2B (High Motion)',
      shortName: 'CogVideoX-2B',
      params: '2B DiT',
      speed: '~4–8 min / clip',
      modes: 'Text-to-Video',
      badge: 'STORYTELLER',
      badgeBg: 'rgba(139,92,246,0.2)',
      badgeFg: '#c4b5fd',
      desc: 'Great prompt adherence for long narrative descriptions and dramatic camera blocking at 720x480.'
    },
    {
      id: 'animatediff-sd15',
      name: 'AnimateDiff + SD 1.5 (Ultra-Fast)',
      shortName: 'AnimateDiff SD1.5',
      params: '~1.2B UNet',
      speed: '~15–30 sec / clip',
      modes: 'Text-to-Video',
      badge: 'ULTRA FAST',
      badgeBg: 'rgba(245,158,11,0.2)',
      badgeFg: '#fcd34d',
      desc: 'Smallest & fastest engine. Ideal for rapid full-song drafts, trippy music videos, and stylized sequences.'
    },
    {
      id: 'zeroscope-v2',
      name: 'ZeroScope v2 576w (Tiny Grindhouse)',
      shortName: 'ZeroScope v2',
      params: '1.7B UNet',
      speed: '~20–40 sec / clip',
      modes: 'Text-to-Video',
      badge: 'TINY & LO-FI',
      badgeBg: 'rgba(236,72,153,0.2)',
      badgeFg: '#f9a8d4',
      desc: 'Classic tiny open-source video model. Blazing fast renders with a gritty analog VHS / dreamlike aesthetic.'
    },
    {
      id: 'svd-xt',
      name: 'Stable Video Diffusion XT (I2V)',
      shortName: 'SVD-XT (I2V)',
      params: '1.5B UNet',
      speed: '~1–2 min / clip',
      modes: 'Image-to-Video',
      badge: 'KEYFRAME I2V',
      badgeBg: 'rgba(249,115,22,0.2)',
      badgeFg: '#fdba74',
      desc: 'Pure Image-to-Video animator. Brings your AudioArc storyboard keyframes to life (auto-creates starter frames if none uploaded).'
    }
  ];

  // --- Read Live AudioArc Project State from IndexedDB (idb-keyval) & localStorage ---
  function idbGet(key) {
    return new Promise(function (resolve) {
      try {
        var req = indexedDB.open('keyval-store');
        req.onerror = function () { resolve(null); };
        req.onsuccess = function () {
          try {
            var db = req.result;
            if (!db.objectStoreNames.contains('keyval')) { db.close(); return resolve(null); }
            var tx = db.transaction('keyval', 'readonly');
            var store = tx.objectStore('keyval');
            var getReq = store.get(key);
            getReq.onsuccess = function () { db.close(); resolve(getReq.result || null); };
            getReq.onerror = function () { db.close(); resolve(null); };
          } catch (e) { resolve(null); }
        };
      } catch (e) { resolve(null); }
    });
  }

  async function readAudioArcState() {
    var sb = await idbGet('audioarc_storyboard');
    if (!sb) {
      try { sb = JSON.parse(localStorage.getItem('audioarc_storyboard') || 'null'); } catch (e) {}
    }
    if (typeof sb === 'string') {
      try { sb = JSON.parse(sb); } catch (e) { sb = null; }
    }
    var refs = await idbGet('audioarc_visual_refs');
    if (!refs) {
      try { refs = JSON.parse(localStorage.getItem('audioarc_visual_refs') || '[]'); } catch (e) { refs = []; }
    }
    var projectName = 'AudioArc_Project';
    try { projectName = (localStorage.getItem('audioarc_project_name') || '').trim() || 'AudioArc_Project'; } catch (e) {}
    var narrative = '';
    try { narrative = localStorage.getItem('audioarc_narrative') || ''; } catch (e) {}
    var styleName = 'Cinematic 35mm Film';
    try { styleName = localStorage.getItem('audioarc_selected_style') || 'Cinematic 35mm Film'; } catch (e) {}

    var storyboard = Array.isArray(sb) ? sb : [];
    var scenes = storyboard.map(function (s, idx) {
      var vp = Array.isArray(s.videoPrompts) ? s.videoPrompts : [];
      return {
        sceneNumber: idx + 1,
        id: s.id || ('scene_' + (idx + 1)),
        groupName: s.groupName || ('Scene ' + (idx + 1)),
        startTime: s.startTime || '',
        endTime: s.endTime || '',
        duration: Number(s.duration) || 5,
        lyric: s.lyric || '',
        description: s.description || '',
        cameraMovement: (s.cameraMovement && s.cameraMovement !== 'none') ? s.cameraMovement : '',
        transitionIn: s.transitionIn || 'cut',
        transitionOut: s.transitionOut || 'cut',
        imagePrompt: s.imagePrompt || '',
        videoPrompt: vp[1] || vp[0] || s.soraPrompt || s.imagePrompt || '',
        soraPrompt: s.soraPrompt || vp[0] || s.imagePrompt || '',
        imageFilename: s.imageFilename || ('scene_' + String(idx + 1).padStart(2, '0') + '.png'),
        generatedImage: s.generatedImage || ''
      };
    });

    var characters = Array.isArray(refs) ? refs.map(function (r) {
      return { name: r.name || '', description: r.description || '' };
    }) : [];

    var keyframeCount = scenes.filter(function (s) { return Boolean(s.generatedImage); }).length;

    return {
      projectName: projectName,
      narrative: narrative,
      styleName: styleName,
      characters: characters,
      scenes: scenes,
      keyframeCount: keyframeCount
    };
  }

  // --- Notebook Generator (nbformat 4.5, Kaggle T4 x2 / P100 Ready) ---
  function toLines(text) {
    var arr = String(text).replace(/\r\n/g, '\n').split('\n');
    return arr.map(function (line, idx) { return idx < arr.length - 1 ? line + '\n' : line; });
  }
  function mdCell(text) { return { cell_type: 'markdown', metadata: {}, source: toLines(text.trim()) }; }
  function codeCell(code) { return { cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: toLines(code.trim()) }; }

  function buildKaggleNotebookJson(opts) {
    var projectName = (opts.projectName || 'AudioArc_Project').trim() || 'AudioArc_Project';
    var styleName = opts.styleName || 'Cinematic 35mm Film';
    var engine = opts.engine || 'ltx-video-0.9.5';
    var qualityPreset = opts.qualityPreset || 'balanced';
    var generationMode = opts.generationMode || 'auto';
    var promptSource = opts.promptSource || 'video';
    var startScene = Math.max(1, Number(opts.startScene) || 1);
    var endScene = Number(opts.endScene) || 0;
    var enableCrossfade = opts.enableCrossfade !== false;
    var cleanScenes = (opts.scenes || []).map(function (s) {
      return {
        sceneNumber: s.sceneNumber,
        groupName: s.groupName,
        startTime: s.startTime,
        endTime: s.endTime,
        duration: s.duration,
        lyric: s.lyric,
        description: s.description,
        cameraMovement: s.cameraMovement,
        transitionIn: s.transitionIn,
        transitionOut: s.transitionOut,
        imagePrompt: s.imagePrompt,
        videoPrompt: s.videoPrompt,
        soraPrompt: s.soraPrompt,
        imageFilename: s.imageFilename
      };
    });

    if (cleanScenes.length === 0) {
      cleanScenes = [
        {
          sceneNumber: 1,
          groupName: 'Opening',
          startTime: '00:00',
          endTime: '00:05',
          duration: 5,
          lyric: 'Sample AudioArc opening shot (generate scenes first to bake your own!)',
          description: 'Slow cinematic dolly through a neon-lit rain-soaked alley at night.',
          cameraMovement: 'Slow Dolly In',
          imagePrompt: 'Cinematic 35mm film still of a lone traveler walking down a rain-slicked neon alleyway at midnight, volumetric mist, Kodak Vision3 500T grain',
          videoPrompt: 'Slow cinematic dolly forward down a rain-slicked neon alleyway at midnight as a lone traveler walks through drifting volumetric mist, shimmering cyan reflections on wet asphalt',
          soraPrompt: 'Cinematic 35mm film shot moving smoothly forward down a rainy cyberpunk alley at midnight. A lone figure walks through drifting mist while neon lights shimmer in puddles.',
          imageFilename: 'scene_01.png'
        }
      ];
    }

    var projectPayload = {
      source: 'AudioArc (Perchance Edition) -> Kaggle Free GPU Video Studio',
      version: '2.0',
      projectName: projectName,
      styleName: styleName,
      narrative: opts.narrative || '',
      characters: opts.characters || [],
      scenes: cleanScenes
    };

    var embeddedJson = JSON.stringify(projectPayload, null, 2)
      .replace(/\\/g, '\\\\')
      .replace(/"""/g, '\\"\\"\\"');

    var cells = [
      mdCell(
        '# 🎬 AudioArc (Perchance) → Kaggle Free Super-GPU Video Studio\n' +
        '### Project: **' + projectName + '** | Style: *' + styleName + '* | Scenes Loaded: **' + cleanScenes.length + '**\n\n' +
        'Render your AudioArc storyboard into real AI video clips & a stitched Master MP4 on **Kaggle\'s FREE Super GPUs (30 hours/week of NVIDIA T4 x2 or P100!)**.\n\n' +
        '### ⚡ 4-Step Kaggle Setup\n' +
        '1. In Kaggle right sidebar → **Settings**: set **Accelerator → `GPU T4 x2`** (or `GPU P100`) and toggle **Internet → ON**.\n' +
        '2. *(Optional)* Click **+ Add Input** → upload your AudioArc **Kaggle Render Pack `.zip`** and/or **`.mp3`/`.wav` song** for keyframe I2V & audio muxing.\n' +
        '3. Pick your model in **Cell 3** (default: **`' + engine + '`** — includes LTX-Video 0.9.5, LTX Classic, Wan 2.1 1.3B, CogVideoX-2B, AnimateDiff SD1.5, ZeroScope v2 & SVD-XT).\n' +
        '4. Click **▶ Run All**! Download your stitched MP4 & scene clips ZIP from Kaggle\'s **Output** panel (ready for **Strangelet Stitch** or **KinetiCUT**!).'
      ),
      codeCell(
        'import os, shutil, torch\n' +
        'print("=== AudioArc Kaggle GPU Diagnostics ===")\n' +
        'if not torch.cuda.is_available():\n' +
        '    raise RuntimeError("NO GPU DETECTED! In Kaggle right sidebar -> Settings -> Accelerator, pick GPU T4 x2 (or P100) and turn Internet ON.")\n' +
        'for idx in range(torch.cuda.device_count()):\n' +
        '    p = torch.cuda.get_device_properties(idx)\n' +
        '    print(f"GPU {idx}: {p.name} | {p.total_memory / (1024**3):.1f} GB VRAM")\n' +
        '_, _, free = shutil.disk_usage("/kaggle/working" if os.path.exists("/kaggle/working") else ".")\n' +
        'print(f"Working Disk Free: {free / (1024**3):.1f} GB | Ready!")'
      ),
      codeCell(
        '%%capture\n' +
        '!pip install -q --upgrade "diffusers>=0.32.2" "transformers>=4.48.0" "accelerate>=1.2.0" \\\n' +
        '    "sentencepiece" "protobuf" "ftfy" "einops" "imageio" "imageio-ffmpeg" "av" "pillow" "tqdm"'
      ),
      codeCell(
        '# ==============================================================================\n' +
        '# AUDIOARC KAGGLE STUDIO SETTINGS — SWITCH MODELS ANYTIME!\n' +
        '#   "ltx-video-0.9.5"  -> Flagship Lightricks LTX-Video 0.9.5 (2B, T2V + I2V, 24fps)\n' +
        '#   "ltx-video-base"   -> Classic Lightricks LTX-Video (2B, T2V + I2V, 24fps)\n' +
        '#   "wan2.1-1.3b"      -> Alibaba Wan 2.1 T2V 1.3B (Best Small Cinema, 16fps)\n' +
        '#   "cogvideox-2b"     -> THUDM CogVideoX-2B (Rich Narrative Motion, 8fps)\n' +
        '#   "animatediff-sd15" -> AnimateDiff + SD 1.5 (ULTRA-FAST ~20s/clip, 8fps)\n' +
        '#   "zeroscope-v2"     -> ZeroScope v2 576w (Tiny Fast Analog/Lo-Fi, 8fps)\n' +
        '#   "svd-xt"           -> Stable Video Diffusion XT (Pure Image-to-Video, 7fps)\n' +
        '# ==============================================================================\n' +
        'MODEL_ENGINE = ' + JSON.stringify(engine) + '\n' +
        'GENERATION_MODE = ' + JSON.stringify(generationMode) + '   # "auto" | "t2v" | "i2v"\n' +
        'QUALITY_PRESET = ' + JSON.stringify(qualityPreset) + '   # "fast_draft" | "balanced" | "cinematic"\n' +
        'PROMPT_SOURCE = ' + JSON.stringify(promptSource) + '    # "video" | "sora" | "image"\n' +
        'START_SCENE = ' + startScene + '\n' +
        'END_SCENE = ' + endScene + '          # 0 = render ALL scenes\n' +
        'BASE_SEED = 42\n' +
        'OVERWRITE_EXISTING = False\n' +
        'ENABLE_CROSSFADE = ' + (enableCrossfade ? 'True' : 'False') + '\n' +
        'CROSSFADE_SECONDS = 0.35\n' +
        'MATCH_AUDIOARC_TIMING = True\n' +
        'TARGET_OUTPUT_WIDTH = 832\n' +
        'TARGET_OUTPUT_HEIGHT = 480\n' +
        'TARGET_OUTPUT_FPS = 24\n' +
        'NEGATIVE_PROMPT = "worst quality, low quality, blurry, jittery, distorted faces, watermark, text overlay, static freeze frame, flickering artifacts"\n' +
        'HF_TOKEN = os.environ.get("HF_TOKEN", None)\n\n' +
        'WORK_DIR = "/kaggle/working/audioarc_out" if os.path.exists("/kaggle/working") else "./audioarc_out"\n' +
        'SCENES_DIR = os.path.join(WORK_DIR, "scenes")\n' +
        'KEYFRAMES_DIR = os.path.join(WORK_DIR, "keyframes")\n' +
        'os.makedirs(SCENES_DIR, exist_ok=True)\n' +
        'os.makedirs(KEYFRAMES_DIR, exist_ok=True)\n' +
        'print(f"Engine: {MODEL_ENGINE} | Mode: {GENERATION_MODE} | Preset: {QUALITY_PRESET}")'
      ),
      codeCell(
        'import json, zipfile\n' +
        'EMBEDDED_PROJECT_JSON = r"""' + embeddedJson + '"""\n' +
        'project_data = json.loads(EMBEDDED_PROJECT_JSON)\n' +
        'found_zip, AUDIO_PATH, KEYFRAME_MAP = None, None, {}\n' +
        'for root in ["/kaggle/input", "."]:\n' +
        '    if not os.path.exists(root): continue\n' +
        '    for dp, _, fns in os.walk(root):\n' +
        '        if os.path.abspath(dp).startswith(os.path.abspath(WORK_DIR)): continue\n' +
        '        for fn in fns:\n' +
        '            low = fn.lower()\n' +
        '            full = os.path.join(dp, fn)\n' +
        '            if low.endswith(".zip") and ("kaggle" in low or "project" in low or "audioarc" in low or "render" in low) and found_zip is None:\n' +
        '                found_zip = full\n' +
        '            elif low.endswith((".mp3", ".wav", ".m4a", ".ogg", ".flac")) and AUDIO_PATH is None:\n' +
        '                AUDIO_PATH = full\n' +
        '            elif low.endswith((".png", ".jpg", ".jpeg", ".webp")):\n' +
        '                KEYFRAME_MAP[fn] = full; KEYFRAME_MAP[low] = full\n' +
        'if found_zip:\n' +
        '    print(f"Extracting uploaded AudioArc ZIP: {found_zip}")\n' +
        '    ex = os.path.join(WORK_DIR, "imported_zip")\n' +
        '    os.makedirs(ex, exist_ok=True)\n' +
        '    with zipfile.ZipFile(found_zip, "r") as zf: zf.extractall(ex)\n' +
        '    for zdp, _, zfns in os.walk(ex):\n' +
        '        for fn in zfns:\n' +
        '            low = fn.lower(); full = os.path.join(zdp, fn)\n' +
        '            if low.endswith((".png", ".jpg", ".jpeg", ".webp")): KEYFRAME_MAP[fn] = full; KEYFRAME_MAP[low] = full\n' +
        '            elif low.endswith((".mp3", ".wav", ".m4a", ".ogg", ".flac")) and AUDIO_PATH is None: AUDIO_PATH = full\n' +
        'SCENES = project_data["scenes"]\n' +
        'PROJECT_TITLE = project_data.get("projectName", "AudioArc_Project")\n' +
        's_idx = max(0, START_SCENE - 1)\n' +
        'e_idx = len(SCENES) if END_SCENE <= 0 else min(len(SCENES), END_SCENE)\n' +
        'SELECTED_SCENES = SCENES[s_idx:e_idx]\n' +
        'print(f"Project: {PROJECT_TITLE} | Queued: {len(SELECTED_SCENES)}/{len(SCENES)} scenes | Keyframes: {len(set(KEYFRAME_MAP.values()))} | Audio: {AUDIO_PATH}")'
      ),
      codeCell(
        'import gc, inspect, time, torch\n' +
        'from PIL import Image\n' +
        'from diffusers.utils import export_to_video\n\n' +
        'PRESETS = {\n' +
        '    "ltx-video-0.9.5":  {"fast_draft": dict(w=512,h=320,f=49,st=20,g=3.5,fps=24), "balanced": dict(w=704,h=480,f=65,st=30,g=3.5,fps=24), "cinematic": dict(w=768,h=512,f=81,st=40,g=4.0,fps=24)},\n' +
        '    "ltx-video-base":   {"fast_draft": dict(w=512,h=320,f=49,st=20,g=3.5,fps=24), "balanced": dict(w=704,h=480,f=65,st=30,g=3.5,fps=24), "cinematic": dict(w=768,h=512,f=81,st=40,g=4.0,fps=24)},\n' +
        '    "wan2.1-1.3b":      {"fast_draft": dict(w=640,h=368,f=33,st=20,g=5.0,fps=16), "balanced": dict(w=832,h=480,f=41,st=30,g=5.0,fps=16), "cinematic": dict(w=832,h=480,f=65,st=40,g=5.0,fps=16)},\n' +
        '    "cogvideox-2b":     {"fast_draft": dict(w=720,h=480,f=25,st=25,g=6.0,fps=8),  "balanced": dict(w=720,h=480,f=41,st=35,g=6.0,fps=8),  "cinematic": dict(w=720,h=480,f=49,st=50,g=6.0,fps=8)},\n' +
        '    "animatediff-sd15": {"fast_draft": dict(w=512,h=320,f=16,st=18,g=7.5,fps=8),  "balanced": dict(w=512,h=384,f=24,st=25,g=7.5,fps=8),  "cinematic": dict(w=576,h=384,f=32,st=32,g=7.5,fps=8)},\n' +
        '    "zeroscope-v2":     {"fast_draft": dict(w=512,h=320,f=16,st=20,g=9.0,fps=8),  "balanced": dict(w=576,h=320,f=24,st=30,g=9.0,fps=8),  "cinematic": dict(w=576,h=320,f=36,st=40,g=9.0,fps=8)},\n' +
        '    "svd-xt":           {"fast_draft": dict(w=576,h=320,f=14,st=18,g=3.0,fps=7),  "balanced": dict(w=768,h=448,f=25,st=25,g=3.0,fps=7),  "cinematic": dict(w=1024,h=576,f=25,st=30,g=3.0,fps=7)},\n' +
        '}\n' +
        'def pick_prompt(sc):\n' +
        '    cam = sc.get("cameraMovement") or ""\n' +
        '    suf = f", camera movement: {cam}" if cam and cam.lower() != "none" else ""\n' +
        '    if PROMPT_SOURCE == "sora": base = sc.get("soraPrompt") or sc.get("videoPrompt") or sc.get("imagePrompt") or ""\n' +
        '    elif PROMPT_SOURCE == "image": base = sc.get("imagePrompt") or sc.get("videoPrompt") or sc.get("soraPrompt") or ""\n' +
        '    else: base = sc.get("videoPrompt") or sc.get("soraPrompt") or sc.get("imagePrompt") or ""\n' +
        '    return (base.strip() + suf).strip()\n' +
        'def find_kf(sc):\n' +
        '    fn = sc.get("imageFilename") or ""\n' +
        '    if fn in KEYFRAME_MAP: return KEYFRAME_MAP[fn]\n' +
        '    if fn.lower() in KEYFRAME_MAP: return KEYFRAME_MAP[fn.lower()]\n' +
        '    n = int(sc.get("sceneNumber", 1))\n' +
        '    for c in [f"scene_{n:02d}.png", f"scene_{n}.png", f"scene_{n:02d}.jpg"]:\n' +
        '        if c in KEYFRAME_MAP: return KEYFRAME_MAP[c]\n' +
        '    return None\n\n' +
        'cfg = PRESETS[MODEL_ENGINE][QUALITY_PRESET]\n' +
        'supports_i2v = MODEL_ENGINE in ("ltx-video-0.9.5", "ltx-video-base", "svd-xt")\n' +
        'has_kf = any(find_kf(sc) is not None for sc in SELECTED_SCENES)\n' +
        'USE_I2V = MODEL_ENGINE == "svd-xt" or (GENERATION_MODE == "i2v" and supports_i2v) or (GENERATION_MODE == "auto" and supports_i2v and has_kf)\n\n' +
        'if USE_I2V:\n' +
        '    missing = [sc for sc in SELECTED_SCENES if find_kf(sc) is None]\n' +
        '    if missing:\n' +
        '        from diffusers import StableDiffusionPipeline, DPMSolverMultistepScheduler\n' +
        '        sd = StableDiffusionPipeline.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", torch_dtype=torch.float16, safety_checker=None, token=HF_TOKEN)\n' +
        '        sd.scheduler = DPMSolverMultistepScheduler.from_config(sd.scheduler.config); sd.enable_model_cpu_offload()\n' +
        '        for sc in missing:\n' +
        '            n = int(sc["sceneNumber"]); p = os.path.join(KEYFRAMES_DIR, f"scene_{n:02d}.png")\n' +
        '            if not os.path.exists(p):\n' +
        '                sd(prompt=sc.get("imagePrompt") or pick_prompt(sc), negative_prompt=NEGATIVE_PROMPT, width=512, height=320, num_inference_steps=20).images[0].save(p)\n' +
        '            KEYFRAME_MAP[f"scene_{n:02d}.png"] = p\n' +
        '            if sc.get("imageFilename"): KEYFRAME_MAP[sc["imageFilename"]] = p\n' +
        '        del sd; gc.collect(); torch.cuda.empty_cache()\n\n' +
        'if MODEL_ENGINE in ("ltx-video-0.9.5", "ltx-video-base"):\n' +
        '    from diffusers import LTXPipeline, LTXImageToVideoPipeline\n' +
        '    repo = "Lightricks/LTX-Video-0.9.5" if MODEL_ENGINE == "ltx-video-0.9.5" else "Lightricks/LTX-Video"\n' +
        '    pipe = (LTXImageToVideoPipeline if USE_I2V else LTXPipeline).from_pretrained(repo, torch_dtype=torch.bfloat16, token=HF_TOKEN)\n' +
        '    pipe.enable_model_cpu_offload()\n' +
        '    if hasattr(pipe, "vae") and hasattr(pipe.vae, "enable_tiling"): pipe.vae.enable_tiling()\n' +
        'elif MODEL_ENGINE == "wan2.1-1.3b":\n' +
        '    from diffusers import AutoencoderKLWan, WanPipeline\n' +
        '    vae = AutoencoderKLWan.from_pretrained("Wan-AI/Wan2.1-T2V-1.3B-Diffusers", subfolder="vae", torch_dtype=torch.float32, token=HF_TOKEN)\n' +
        '    pipe = WanPipeline.from_pretrained("Wan-AI/Wan2.1-T2V-1.3B-Diffusers", vae=vae, torch_dtype=torch.float16, token=HF_TOKEN)\n' +
        '    pipe.enable_model_cpu_offload()\n' +
        'elif MODEL_ENGINE == "cogvideox-2b":\n' +
        '    from diffusers import CogVideoXPipeline\n' +
        '    pipe = CogVideoXPipeline.from_pretrained("THUDM/CogVideoX-2b", torch_dtype=torch.float16, token=HF_TOKEN)\n' +
        '    pipe.enable_model_cpu_offload(); pipe.vae.enable_slicing(); pipe.vae.enable_tiling()\n' +
        'elif MODEL_ENGINE == "animatediff-sd15":\n' +
        '    from diffusers import AnimateDiffPipeline, MotionAdapter, DDIMScheduler\n' +
        '    adapter = MotionAdapter.from_pretrained("guoyww/animatediff-motion-adapter-v1-5-2", torch_dtype=torch.float16, token=HF_TOKEN)\n' +
        '    pipe = AnimateDiffPipeline.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", motion_adapter=adapter, torch_dtype=torch.float16, safety_checker=None, token=HF_TOKEN)\n' +
        '    pipe.scheduler = DDIMScheduler.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", subfolder="scheduler", clip_sample=False, timestep_spacing="linspace", beta_schedule="linear", steps_offset=1)\n' +
        '    pipe.enable_vae_slicing(); pipe.enable_model_cpu_offload()\n' +
        'elif MODEL_ENGINE == "zeroscope-v2":\n' +
        '    from diffusers import DiffusionPipeline, DPMSolverMultistepScheduler\n' +
        '    pipe = DiffusionPipeline.from_pretrained("cerspense/zeroscope_v2_576w", torch_dtype=torch.float16, token=HF_TOKEN)\n' +
        '    pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config)\n' +
        '    pipe.enable_model_cpu_offload(); pipe.enable_vae_slicing()\n' +
        'elif MODEL_ENGINE == "svd-xt":\n' +
        '    from diffusers import StableVideoDiffusionPipeline\n' +
        '    pipe = StableVideoDiffusionPipeline.from_pretrained("stabilityai/stable-video-diffusion-img2vid-xt", torch_dtype=torch.float16, variant="fp16", token=HF_TOKEN)\n' +
        '    pipe.enable_model_cpu_offload()\n\n' +
        'rendered_clips = []\n' +
        'for idx, sc in enumerate(SELECTED_SCENES, 1):\n' +
        '    num = int(sc["sceneNumber"]); out_mp4 = os.path.join(SCENES_DIR, f"scene_{num:03d}.mp4")\n' +
        '    if os.path.exists(out_mp4) and not OVERWRITE_EXISTING:\n' +
        '        rendered_clips.append((sc, out_mp4)); continue\n' +
        '    prompt = pick_prompt(sc); gen = torch.Generator("cuda").manual_seed(BASE_SEED + num)\n' +
        '    print(f"[{idx}/{len(SELECTED_SCENES)}] Rendering Scene {num:02d}...")\n' +
        '    try:\n' +
        '        if MODEL_ENGINE == "svd-xt":\n' +
        '            img = Image.open(find_kf(sc)).convert("RGB").resize((cfg["w"], cfg["h"]))\n' +
        '            frames = pipe(img, decode_chunk_size=4, num_frames=cfg["f"], num_inference_steps=cfg["st"], generator=gen).frames[0]\n' +
        '        elif MODEL_ENGINE == "cogvideox-2b":\n' +
        '            frames = pipe(prompt=prompt, num_frames=cfg["f"], num_inference_steps=cfg["st"], guidance_scale=cfg["g"], generator=gen).frames[0]\n' +
        '        else:\n' +
        '            kw = dict(prompt=prompt, negative_prompt=NEGATIVE_PROMPT, width=cfg["w"], height=cfg["h"], num_frames=cfg["f"], num_inference_steps=cfg["st"], guidance_scale=cfg["g"], generator=gen)\n' +
        '            if MODEL_ENGINE.startswith("ltx"):\n' +
        '                cp = inspect.signature(pipe.__call__).parameters\n' +
        '                if "decode_timestep" in cp: kw["decode_timestep"] = 0.05\n' +
        '                if "decode_noise_scale" in cp: kw["decode_noise_scale"] = 0.025\n' +
        '                if USE_I2V: kw["image"] = Image.open(find_kf(sc)).convert("RGB").resize((cfg["w"], cfg["h"]))\n' +
        '            frames = pipe(**kw).frames[0]\n' +
        '        export_to_video(frames, out_mp4, fps=cfg["fps"])\n' +
        '        rendered_clips.append((sc, out_mp4))\n' +
        '    except RuntimeError as err:\n' +
        '        print(f"Scene {num:02d} error: {err} (try fast_draft or animatediff-sd15)")\n' +
        '    finally:\n' +
        '        gc.collect(); torch.cuda.empty_cache()\n' +
        'del pipe; gc.collect(); torch.cuda.empty_cache()\n' +
        'print(f"Batch complete: {len(rendered_clips)}/{len(SELECTED_SCENES)} clips ready.")'
      ),
      codeCell(
        'import subprocess, shutil, zipfile\n' +
        'safe = "".join(c if c.isalnum() or c in ("-","_") else "_" for c in PROJECT_TITLE).strip("_") or "AudioArc"\n' +
        'NORM_DIR = os.path.join(WORK_DIR, "normalized"); os.makedirs(NORM_DIR, exist_ok=True)\n' +
        'def probe(p):\n' +
        '    o = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",p], text=True).strip()\n' +
        '    return float(o) if o else 3.0\n' +
        'norms = []\n' +
        'for sc, cp in rendered_clips:\n' +
        '    td = max(1.0, float(sc.get("duration") or 5.0)); ad = max(0.5, probe(cp))\n' +
        '    pf = min(2.8, max(0.5, td / ad)) if MATCH_AUDIOARC_TIMING else 1.0\n' +
        '    np_out = os.path.join(NORM_DIR, f"norm_{int(sc[\'sceneNumber\']):03d}.mp4")\n' +
        '    vf = f"setpts={pf:.4f}*PTS,scale={TARGET_OUTPUT_WIDTH}:{TARGET_OUTPUT_HEIGHT}:force_original_aspect_ratio=decrease,pad={TARGET_OUTPUT_WIDTH}:{TARGET_OUTPUT_HEIGHT}:(ow-iw)/2:(oh-ih)/2:black,fps={TARGET_OUTPUT_FPS},format=yuv420p"\n' +
        '    subprocess.run(["ffmpeg","-y","-i",cp,"-vf",vf,"-t",f"{td:.2f}","-c:v","libx264","-preset","medium","-crf","19","-an",np_out], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)\n' +
        '    norms.append(np_out)\n' +
        'if norms:\n' +
        '    clist = os.path.join(WORK_DIR, "concat.txt")\n' +
        '    with open(clist, "w") as f:\n' +
        '        for p in norms: f.write(f"file \'{os.path.abspath(p)}\'\\n")\n' +
        '    silent = os.path.join(WORK_DIR, f"{safe}_silent.mp4")\n' +
        '    final = os.path.join(WORK_DIR, f"{safe}_Final_Master.mp4")\n' +
        '    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",clist,"-c:v","libx264","-preset","medium","-crf","18","-pix_fmt","yuv420p",silent], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)\n' +
        '    if AUDIO_PATH and os.path.exists(AUDIO_PATH):\n' +
        '        subprocess.run(["ffmpeg","-y","-i",silent,"-i",AUDIO_PATH,"-c:v","copy","-c:a","aac","-b:a","192k","-shortest",final], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)\n' +
        '    else: shutil.copyfile(silent, final)\n' +
        '    zout = os.path.join(WORK_DIR, f"{safe}_Rendered_Scenes.zip")\n' +
        '    with zipfile.ZipFile(zout, "w", zipfile.ZIP_DEFLATED) as zf:\n' +
        '        for _, cp in rendered_clips: zf.write(cp, os.path.join("scenes", os.path.basename(cp)))\n' +
        '        zf.write(final, os.path.basename(final))\n' +
        '    print("READY IN KAGGLE OUTPUT:", final, "and", zout)'
      )
    ];

    return JSON.stringify({
      nbformat: 4,
      nbformat_minor: 5,
      metadata: {
        kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' },
        language_info: { name: 'python', version: '3.10.12' },
        kaggle: { accelerator: 'nvidiaTeslaT4', dataSources: [], isInternetEnabled: true, language: 'python', sourceType: 'notebook', isGpuEnabled: true }
      },
      cells: cells
    }, null, 2);
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      URL.revokeObjectURL(url);
    }, 3000);
  }

  function cleanSlug(name) {
    return String(name || 'AudioArc_Project').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'audioarc';
  }

  async function ensureJSZip() {
    if (window.JSZip) return window.JSZip;
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
      s.onload = function () { resolve(window.JSZip); };
      s.onerror = function () { reject(new Error('Failed to load JSZip')); };
      document.head.appendChild(s);
    });
  }

  async function exportKaggleNotebookDirect(opts) {
    var state = await readAudioArcState();
    var merged = Object.assign({}, state, opts || {});
    var ipynb = buildKaggleNotebookJson(merged);
    var eng = (merged.engine || 'ltx-video-0.9.5').replace(/[^a-z0-9]/gi, '_');
    downloadBlob(new Blob([ipynb], { type: 'application/x-ipynb+json' }), cleanSlug(state.projectName) + '_kaggle_' + eng + '.ipynb');
  }

  async function exportKaggleRenderPackZip(opts) {
    var state = await readAudioArcState();
    var merged = Object.assign({}, state, opts || {});
    var JSZipLib = await ensureJSZip();
    var zip = new JSZipLib();
    zip.file('audioarc_kaggle_studio.ipynb', buildKaggleNotebookJson(merged));
    zip.file('project_data.json', JSON.stringify({
      version: '1.2-kaggle-pack',
      projectName: state.projectName,
      styleName: state.styleName,
      narrative: state.narrative,
      characters: state.characters,
      scenes: state.scenes.map(function (s) {
        var copy = Object.assign({}, s);
        delete copy.generatedImage;
        return copy;
      })
    }, null, 2));
    zip.file('kaggle_gpu_guide.txt',
      'AUDIOARC -> KAGGLE FREE GPU STUDIO\n' +
      '1. Go to https://www.kaggle.com/code -> New Notebook -> File -> Import Notebook -> upload audioarc_kaggle_studio.ipynb\n' +
      '2. Right sidebar: Accelerator -> GPU T4 x2 (or P100) and Internet -> ON\n' +
      '3. Optional: Click + Add Input -> Upload this ZIP + your .mp3/.wav song for keyframe I2V & audio muxing\n' +
      '4. Click Run All! Finish your cut in Strangelet Stitch (https://lordgriefo.github.io/strangelet-stitch/) or KinetiCUT (https://lordgriefo.github.io/Interzone-Drive-In/?tab=editor).\n'
    );
    var imgFolder = zip.folder('images');
    state.scenes.forEach(function (s, idx) {
      if (s.generatedImage && s.generatedImage.indexOf('base64,') !== -1) {
        var parts = s.generatedImage.split('base64,');
        var fname = s.imageFilename || ('scene_' + String(idx + 1).padStart(2, '0') + '.png');
        imgFolder.file(fname, parts[1], { base64: true });
      }
    });
    var blob = await zip.generateAsync({ type: 'blob' });
    downloadBlob(blob, cleanSlug(state.projectName) + '_kaggle_render_pack.zip');
  }

  // Expose helper API for debugging / console tests
  window.__audioArcKaggleApi = {
    buildKaggleNotebookJson: buildKaggleNotebookJson,
    exportKaggleNotebookDirect: exportKaggleNotebookDirect,
    exportKaggleRenderPackZip: exportKaggleRenderPackZip,
    openModal: openKaggleStudioModal
  };

  // --- Interactive Kaggle Studio Modal ---
  async function openKaggleStudioModal() {
    var existing = document.getElementById('aa-kaggle-studio-modal');
    if (existing) existing.remove();

    var state = await readAudioArcState();
    var selectedEngine = 'ltx-video-0.9.5';

    var overlay = document.createElement('div');
    overlay.id = 'aa-kaggle-studio-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.82);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif;';
    overlay.onclick = function (e) { if (e.target === overlay) overlay.remove(); };

    var card = document.createElement('div');
    card.style.cssText = 'background:#121216;border:1px solid rgba(34,211,238,0.35);border-radius:16px;width:100%;max-width:860px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.7);color:#f3f4f6;';

    function renderEngineCards() {
      return ENGINES.map(function (eng) {
        var active = eng.id === selectedEngine;
        return '<button type="button" data-eng="' + eng.id + '" style="text-align:left;padding:12px;border-radius:12px;cursor:pointer;transition:all 0.15s;border:1px solid ' +
          (active ? '#22d3ee' : 'rgba(255,255,255,0.1)') + ';background:' +
          (active ? 'rgba(8,51,68,0.55)' : 'rgba(255,255,255,0.02)') + ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">' +
          '<span style="font-weight:700;font-size:13px;color:#fff;">' + (active ? '✓ ' : '') + eng.name + '</span>' +
          '<span style="font-size:9px;font-family:monospace;font-weight:700;padding:2px 6px;border-radius:5px;background:' + eng.badgeBg + ';color:' + eng.badgeFg + ';">' + eng.badge + '</span>' +
          '</div>' +
          '<div style="font-size:11px;color:#9ca3af;line-height:1.45;margin-bottom:6px;">' + eng.desc + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;font-size:10px;font-family:monospace;">' +
          '<span style="background:rgba(0,0,0,0.45);padding:2px 6px;border-radius:4px;color:#d1d5db;">' + eng.params + '</span>' +
          '<span style="background:rgba(0,0,0,0.45);padding:2px 6px;border-radius:4px;color:#6ee7b7;">⚡ ' + eng.speed + '</span>' +
          '<span style="background:rgba(0,0,0,0.45);padding:2px 6px;border-radius:4px;color:#67e8f9;">' + eng.modes + '</span>' +
          '</div></button>';
      }).join('');
    }

    card.innerHTML =
      '<div style="padding:16px 22px;border-bottom:1px solid rgba(255,255,255,0.1);background:linear-gradient(90deg,rgba(8,51,68,0.65),#15151c,rgba(6,78,59,0.45));display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
        '<div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span style="font-size:17px;font-weight:800;color:#fff;">🚀 Kaggle Free Super-GPU Video Studio</span>' +
            '<span style="font-size:10px;font-family:monospace;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid rgba(16,185,129,0.4);">30 HRS/WK FREE • T4 x2 / P100</span>' +
          '</div>' +
          '<div style="font-size:12px;color:#9ca3af;margin-top:3px;">Project: <b style="color:#fff;">' + state.projectName + '</b> · <b style="color:#67e8f9;">' + state.scenes.length + ' scenes</b> · <b style="color:#6ee7b7;">' + state.keyframeCount + ' keyframes</b></div>' +
        '</div>' +
        '<button type="button" id="aa-ks-close" style="background:rgba(255,255,255,0.08);border:0;color:#fff;width:32px;height:32px;border-radius:8px;cursor:pointer;font-size:16px;">✕</button>' +
      '</div>' +
      '<div style="padding:18px 22px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:16px;">' +
        '<div>' +
          '<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#67e8f9;margin-bottom:8px;">1. Pick Default Video Engine (All 7 Are Included in the Notebook!)</div>' +
          '<div id="aa-ks-engines" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;">' + renderEngineCards() + '</div>' +
        '</div>' +
        '<div style="background:rgba(0,0,0,0.35);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:12px 14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">' +
          '<div><label style="display:block;font-size:10px;font-weight:700;color:#9ca3af;margin-bottom:4px;text-transform:uppercase;">Quality / Speed</label>' +
            '<select id="aa-ks-quality" style="width:100%;background:#181820;color:#fff;border:1px solid rgba(255,255,255,0.15);border-radius:8px;padding:7px;font-size:12px;">' +
              '<option value="fast_draft">⚡ Fast Draft (2x-3x faster)</option>' +
              '<option value="balanced" selected>🎬 Balanced (T4 Sweet Spot)</option>' +
              '<option value="cinematic">✨ Cinematic (Higher Res)</option>' +
            '</select></div>' +
          '<div><label style="display:block;font-size:10px;font-weight:700;color:#9ca3af;margin-bottom:4px;text-transform:uppercase;">Mode</label>' +
            '<select id="aa-ks-mode" style="width:100%;background:#181820;color:#fff;border:1px solid rgba(255,255,255,0.15);border-radius:8px;padding:7px;font-size:12px;">' +
              '<option value="auto" selected>🤖 Auto (I2V if keyframes)</option>' +
              '<option value="t2v">✍️ Text-to-Video</option>' +
              '<option value="i2v">🖼️ Image-to-Video</option>' +
            '</select></div>' +
          '<div><label style="display:block;font-size:10px;font-weight:700;color:#9ca3af;margin-bottom:4px;text-transform:uppercase;">Prompt Track</label>' +
            '<select id="aa-ks-prompt" style="width:100%;background:#181820;color:#fff;border:1px solid rgba(255,255,255,0.15);border-radius:8px;padding:7px;font-size:12px;">' +
              '<option value="video" selected>🎥 Video Motion Prompt</option>' +
              '<option value="sora">🎞️ Sora Cinema Prompt</option>' +
              '<option value="image">📸 Master Image Prompt</option>' +
            '</select></div>' +
        '</div>' +
        '<div style="background:linear-gradient(135deg,rgba(6,78,59,0.28),rgba(0,0,0,0.45),rgba(8,51,68,0.28));border:1px solid rgba(16,185,129,0.3);border-radius:12px;padding:12px 14px;font-size:12px;color:#d1d5db;line-height:1.55;">' +
          '<b style="color:#6ee7b7;">Quick Launch:</b> 1) Download <b>.ipynb</b> or <b>Kaggle Render Pack (.zip)</b> → 2) Open <b>kaggle.com/code</b> → <b>New Notebook</b> → <b>File → Import Notebook</b> → 3) Right sidebar: <b>Accelerator → GPU T4 x2</b> &amp; <b>Internet → ON</b> → 4) Click <b>▶ Run All</b>!' +
        '</div>' +
      '</div>' +
      '<div style="padding:14px 22px;border-top:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.5);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:#9ca3af;">' +
          '<span>Finish cut in:</span>' +
          '<a href="https://lordgriefo.github.io/strangelet-stitch/" target="_blank" rel="noopener noreferrer" style="padding:3px 8px;border-radius:6px;background:rgba(168,85,247,0.2);color:#e9d5ff;border:1px solid rgba(192,132,252,0.4);text-decoration:none;font-weight:700;">🪡 Strangelet Stitch ↗</a>' +
          '<a href="https://lordgriefo.github.io/Interzone-Drive-In/?tab=editor" target="_blank" rel="noopener noreferrer" style="padding:3px 8px;border-radius:6px;background:rgba(6,182,212,0.2);color:#cffafe;border:1px solid rgba(34,211,238,0.4);text-decoration:none;font-weight:700;">🎞️ KinetiCUT ↗</a>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="aa-ks-zip" style="padding:8px 13px;border-radius:10px;background:rgba(234,179,8,0.18);color:#fef08a;border:1px solid rgba(234,179,8,0.45);font-weight:700;font-size:12px;cursor:pointer;">📦 Kaggle Render Pack (.zip)</button>' +
          '<a href="https://www.kaggle.com/code" target="_blank" rel="noopener noreferrer" style="padding:8px 13px;border-radius:10px;background:rgba(255,255,255,0.08);color:#a5f3fc;border:1px solid rgba(255,255,255,0.18);font-weight:700;font-size:12px;text-decoration:none;">↗ Open Kaggle</a>' +
          '<button type="button" id="aa-ks-dl" style="padding:8px 16px;border-radius:10px;background:linear-gradient(90deg,#06b6d4,#10b981);color:#041316;border:0;font-weight:800;font-size:12px;cursor:pointer;">⬇️ Download Kaggle Notebook (.ipynb)</button>' +
        '</div>' +
      '</div>';

    overlay.appendChild(card);
    document.body.appendChild(overlay);

    function getOpts() {
      return {
        engine: selectedEngine,
        qualityPreset: document.getElementById('aa-ks-quality').value,
        generationMode: document.getElementById('aa-ks-mode').value,
        promptSource: document.getElementById('aa-ks-prompt').value
      };
    }

    function bindEngineClicks() {
      var box = document.getElementById('aa-ks-engines');
      if (!box) return;
      box.querySelectorAll('button[data-eng]').forEach(function (btn) {
        btn.onclick = function () {
          selectedEngine = btn.getAttribute('data-eng');
          box.innerHTML = renderEngineCards();
          bindEngineClicks();
        };
      });
    }
    bindEngineClicks();

    document.getElementById('aa-ks-close').onclick = function () { overlay.remove(); };
    document.getElementById('aa-ks-dl').onclick = function () { exportKaggleNotebookDirect(getOpts()); };
    document.getElementById('aa-ks-zip').onclick = function () { exportKaggleRenderPackZip(getOpts()); };
  }

  // --- Safe React Controlled-Input Setter for Style Forge Sparks ---
  function setReactInputValue(inputEl, value) {
    try {
      var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inputEl, value);
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.focus();
    } catch (e) {
      inputEl.value = value;
    }
  }

  // --- Non-Destructive DOM Enhancements ---
  function enhanceUI() {
    // 1. Header: add Kaggle GPU launcher & ensure "N Inf." stays visible on narrower viewports
    var header = document.querySelector('header');
    if (header) {
      // Un-hide the "N Inf." counter pill (was hidden 2xl:flex)
      header.querySelectorAll('div').forEach(function (el) {
        if (el.children.length === 1 && /\bInf\./.test(el.textContent || '') && el.className.indexOf('hidden') !== -1) {
          el.className = el.className.replace(/\bhidden\b/g, '').replace(/\b2xl:flex\b/g, 'flex');
          el.style.display = 'flex';
          el.style.whiteSpace = 'nowrap';
          el.style.color = '#93c5fd';
        }
      });

      if (!document.getElementById('aa-header-kaggle-btn')) {
        var importBtn = header.querySelector('button[title="Import Project"]');
        if (importBtn && importBtn.parentElement) {
          var kBtn = document.createElement('button');
          kBtn.id = 'aa-header-kaggle-btn';
          kBtn.type = 'button';
          kBtn.title = 'Open Kaggle Free Super-GPU Video Studio (LTX-Video, Wan 2.1, CogVideoX, AnimateDiff & more)';
          kBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:8px;background:linear-gradient(90deg,rgba(8,145,178,0.3),rgba(16,185,129,0.28));border:1px solid rgba(34,211,238,0.45);color:#a5f3fc;font-size:11px;font-weight:800;cursor:pointer;margin-right:4px;white-space:nowrap;';
          kBtn.innerHTML = '<span>🚀</span><span>Kaggle GPU</span>';
          kBtn.onclick = function () { openKaggleStudioModal(); };
          importBtn.parentElement.insertBefore(kBtn, importBtn);
        }
      }
    }

    // 2. Influence Library: Promote "Ask master cinematographer..." into a glowing Style Forge panel
    var askInput = document.querySelector('input[placeholder*="Ask master cinematographer"]');
    if (askInput && !askInput.dataset.aaStyleForgeEnhanced) {
      askInput.dataset.aaStyleForgeEnhanced = '1';
      var row = askInput.parentElement;
      if (row && row.parentElement) {
        var wrap = document.createElement('div');
        wrap.id = 'aa-style-forge-panel';
        wrap.style.cssText = 'border-radius:12px;background:linear-gradient(135deg,rgba(88,28,135,0.48),rgba(24,18,38,0.95),rgba(120,53,15,0.35));border:1px solid rgba(192,132,252,0.5);padding:10px 12px;margin-bottom:4px;box-shadow:0 8px 24px rgba(59,7,100,0.3);';

        var hdr = document.createElement('div');
        hdr.style.cssText = 'display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;';
        hdr.innerHTML =
          '<span style="font-size:12px;font-weight:800;color:#fff;letter-spacing:0.04em;text-transform:uppercase;">🔥 Style Forge</span>' +
          '<span style="font-size:9px;font-family:monospace;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(168,85,247,0.25);color:#e9d5ff;border:1px solid rgba(192,132,252,0.4);">MASTER CINEMATOGRAPHER</span>';

        var sub = document.createElement('div');
        sub.style.cssText = 'font-size:11px;color:#d8b4fe;line-height:1.35;margin-bottom:7px;';
        sub.innerHTML = 'Type <b style="color:#fff;">anything</b> — a vibe, place, film, or weird idea — for a cinematographer\'s lighting, lens &amp; camera take.';

        askInput.placeholder = 'Try "1970s haunted roller rink on 16mm" or "Lynchian desert motel"...';
        var askBtn = row.querySelector('button');
        if (askBtn) {
          askBtn.style.background = 'linear-gradient(90deg,#9333ea,#f59e0b)';
          askBtn.style.color = '#fff';
          askBtn.style.border = '0';
          askBtn.style.fontWeight = '800';
        }

        var sparks = document.createElement('div');
        sparks.style.cssText = 'display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;align-items:center;';
        sparks.innerHTML = '<span style="font-size:9px;color:#c084fc;font-weight:700;text-transform:uppercase;">Sparks:</span>';
        ['16mm Acid Western', 'Rainy Neon Laundromat', '1970s Giallo Fever Dream', 'Analog VHS Skate Tape'].forEach(function (sp) {
          var chip = document.createElement('button');
          chip.type = 'button';
          chip.textContent = '+ ' + sp;
          chip.style.cssText = 'font-size:9px;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,0.06);color:#e9d5ff;border:1px solid rgba(255,255,255,0.12);cursor:pointer;';
          chip.onclick = function () { setReactInputValue(askInput, sp); };
          sparks.appendChild(chip);
        });

        row.parentElement.insertBefore(wrap, row);
        wrap.appendChild(hdr);
        wrap.appendChild(sub);
        wrap.appendChild(row);
        wrap.appendChild(sparks);
      }
    }

    // 3. Export Suite Modal: inject Kaggle tiles + Strangelet Finishing Suite banner (Stitch & KinetiCUT)
    var exportHeaders = document.querySelectorAll('h3');
    exportHeaders.forEach(function (h3) {
      if ((h3.textContent || '').indexOf('Export Suite') === -1) return;
      var modal = h3.closest('.rounded-2xl');
      if (!modal || modal.dataset.aaKaggleExportEnhanced) return;
      modal.dataset.aaKaggleExportEnhanced = '1';

      var grid = modal.querySelector('.grid.grid-cols-2');
      if (grid) {
        var makeTile = function (label, icon, border, bg, fn) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'export-btn';
          b.style.borderColor = border;
          b.style.background = bg;
          b.style.color = '#e0f2fe';
          b.innerHTML = '<span style="font-size:20px;line-height:1;">' + icon + '</span><span>' + label + '</span>';
          b.onclick = fn;
          return b;
        };
        var firstChild = grid.firstElementChild;
        var studioTile = makeTile('Kaggle Studio', '🚀', 'rgba(34,211,238,0.55)', 'linear-gradient(135deg,rgba(8,51,68,0.55),rgba(6,78,59,0.45))', function () {
          openKaggleStudioModal();
        });
        var nbTile = makeTile('Kaggle (.ipynb)', '⬇️', 'rgba(34,211,238,0.35)', 'rgba(8,51,68,0.28)', function () {
          exportKaggleNotebookDirect({});
        });
        var zipTile = makeTile('Kaggle Pack (.zip)', '📦', 'rgba(16,185,129,0.4)', 'rgba(6,78,59,0.3)', function () {
          exportKaggleRenderPackZip({});
        });
        if (firstChild && firstChild.nextSibling) {
          grid.insertBefore(zipTile, firstChild.nextSibling);
          grid.insertBefore(nbTile, zipTile);
          grid.insertBefore(studioTile, nbTile);
        } else {
          grid.appendChild(studioTile);
          grid.appendChild(nbTile);
          grid.appendChild(zipTile);
        }
      }

      // Add Strangelet Finishing Suite banner (Stitch & KinetiCUT)
      var banner = document.createElement('div');
      banner.style.cssText = 'padding:12px 16px;background:linear-gradient(90deg,rgba(88,28,135,0.48),rgba(112,26,117,0.32),rgba(8,51,68,0.45));border-top:1px solid rgba(192,132,252,0.3);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;';
      banner.innerHTML =
        '<div>' +
          '<div style="font-weight:800;color:#fff;">✂️ Finish Your Cut — Strangelet Video Editors <span style="font-size:9px;font-family:monospace;padding:1px 6px;border-radius:4px;background:rgba(168,85,247,0.25);color:#e9d5ff;margin-left:4px;">SOUP TO NUTS</span></div>' +
          '<div style="font-size:11px;color:#d1d5db;margin-top:2px;">Drop rendered Kaggle / AI MP4s + song into Stitch or KinetiCUT · <a href="https://github.com/lordgriefo/strangelet-stitch/releases/tag/v1.1.0" target="_blank" rel="noopener noreferrer" style="color:#d8b4fe;text-decoration:underline;">Stitch .exe</a> · <a href="https://github.com/lordgriefo/strangelet-kineto-cut/releases/download/v1.27/Strangelet.Kineto-Cut-Setup-1.27.exe" target="_blank" rel="noopener noreferrer" style="color:#67e8f9;text-decoration:underline;">KinetiCUT .exe</a></div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<a href="https://lordgriefo.github.io/strangelet-stitch/" target="_blank" rel="noopener noreferrer" style="padding:6px 11px;border-radius:8px;background:#9333ea;color:#fff;font-weight:700;font-size:11px;text-decoration:none;">🪡 Stitch ↗</a>' +
          '<a href="https://lordgriefo.github.io/Interzone-Drive-In/?tab=editor" target="_blank" rel="noopener noreferrer" style="padding:6px 11px;border-radius:8px;background:#0891b2;color:#fff;font-weight:700;font-size:11px;text-decoration:none;">🎞️ KinetiCUT ↗</a>' +
        '</div>';
      modal.appendChild(banner);
    });
  }

  var timer = null;
  function scheduleEnhance() {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      try { enhanceUI(); } catch (e) {}
    }, 120);
  }

  function start() {
    enhanceUI();
    var obs = new MutationObserver(scheduleEnhance);
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
  console.info('[AudioArc] Kaggle Super-GPU Studio + Style Forge + Strangelet Finishing Suite add-on active.');
})();
