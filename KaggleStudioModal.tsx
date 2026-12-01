import React, { useState, useMemo } from 'react';
import {
  X,
  Download,
  ExternalLink,
  Cpu,
  Zap,
  CheckCircle2,
  Copy,
  Check,
  FileArchive,
  Layers,
  Sliders,
  Rocket,
  Image as ImageIcon,
  Music,
} from 'lucide-react';
import {
  KAGGLE_VIDEO_ENGINES,
  KaggleVideoEngineId,
  KaggleQualityPreset,
  KaggleGenerationMode,
  KagglePromptSource,
  KaggleSceneInput,
  buildKaggleNotebookJson,
  getKaggleGuideText,
} from './kaggleNotebookGenerator';

export interface KaggleRenderPackConfig {
  engine: KaggleVideoEngineId;
  qualityPreset: KaggleQualityPreset;
  generationMode: KaggleGenerationMode;
  promptSource: KagglePromptSource;
  startScene: number;
  endScene: number;
  enableCrossfade: boolean;
}

interface KaggleStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  narrative: string;
  styleName: string;
  audioFileName: string;
  hasAudioTrack?: boolean;
  characters: Array<{ name: string; description: string }>;
  scenes: KaggleSceneInput[];
  keyframeCount: number;
  onDownloadKagglePack: (config: KaggleRenderPackConfig) => void;
  onNotify?: (msg: string) => void;
  getExportFilename: (suffix: string, ext: string) => string;
}

const BADGE_STYLES: Record<string, string> = {
  cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  sky: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  emerald: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  violet: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
  amber: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  pink: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
  orange: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
};

export const KaggleStudioModal: React.FC<KaggleStudioModalProps> = ({
  isOpen,
  onClose,
  projectName,
  narrative,
  styleName,
  audioFileName,
  hasAudioTrack,
  characters,
  scenes,
  keyframeCount,
  onDownloadKagglePack,
  onNotify,
  getExportFilename,
}) => {
  const [selectedEngine, setSelectedEngine] = useState<KaggleVideoEngineId>('ltx-video-0.9.5');
  const [qualityPreset, setQualityPreset] = useState<KaggleQualityPreset>('balanced');
  const [generationMode, setGenerationMode] = useState<KaggleGenerationMode>('auto');
  const [promptSource, setPromptSource] = useState<KagglePromptSource>('video');
  const [startScene, setStartScene] = useState<number>(1);
  const [endScene, setEndScene] = useState<number>(0); // 0 = all scenes
  const [enableCrossfade, setEnableCrossfade] = useState<boolean>(true);
  const [copiedSteps, setCopiedSteps] = useState<boolean>(false);

  const selectedMeta = useMemo(
    () => KAGGLE_VIDEO_ENGINES.find((e) => e.id === selectedEngine) || KAGGLE_VIDEO_ENGINES[0],
    [selectedEngine]
  );

  if (!isOpen) return null;

  const effectiveTotal = scenes.length;
  const effectiveEnd = endScene <= 0 ? effectiveTotal : Math.min(effectiveTotal, endScene);
  const queuedCount = effectiveTotal > 0 ? Math.max(0, effectiveEnd - Math.max(1, startScene) + 1) : 0;

  const handleDownloadNotebook = () => {
    const ipynbContent = buildKaggleNotebookJson({
      projectName,
      narrative,
      styleName,
      audioFileName,
      characters,
      scenes,
      engine: selectedEngine,
      qualityPreset,
      generationMode,
      promptSource,
      startScene,
      endScene,
      enableCrossfade,
    });
    const blob = new Blob([ipynbContent], { type: 'application/x-ipynb+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = getExportFilename(`kaggle_${selectedEngine.replace(/[^a-z0-9]/gi, '_')}`, 'ipynb');
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    onNotify?.(
      `Downloaded Kaggle GPU Notebook (${selectedMeta.shortName}) pre-loaded with ${
        scenes.length > 0 ? `${queuedCount} scenes` : 'demo scenes'
      }!`
    );
  };

  const handleCopyGuide = () => {
    navigator.clipboard.writeText(getKaggleGuideText(projectName));
    setCopiedSteps(true);
    setTimeout(() => setCopiedSteps(false), 2000);
    onNotify?.('Copied Kaggle Free GPU setup guide to clipboard!');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-center items-center p-3 sm:p-5 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#121216] border border-cyan-500/30 rounded-2xl w-full max-w-4xl max-h-[92vh] shadow-2xl shadow-cyan-950/40 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-cyan-950/60 via-[#15151c] to-emerald-950/40 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
              <Rocket size={20} className="text-cyan-300" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                  Kaggle Free Super-GPU Video Studio
                </h3>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  30 HRS/WK FREE • T4 x2 / P100
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5 truncate">
                Design in AudioArc → render real AI video on Kaggle with LTX-Video, Wan 2.1 1.3B, CogVideoX-2B, AnimateDiff &amp; more.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://www.kaggle.com/code"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600/25 hover:bg-cyan-600/40 text-cyan-200 text-xs font-bold rounded-lg border border-cyan-400/40 transition-colors"
              title="Open Kaggle Notebooks in a new tab"
            >
              <ExternalLink size={13} />
              <span>Open Kaggle</span>
            </a>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close Kaggle Studio Modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 custom-scrollbar">
          {/* Status Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-black/40 border border-white/10 rounded-xl p-3">
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Project</div>
              <div className="text-xs font-bold text-white truncate mt-0.5">{projectName || 'AudioArc_Project'}</div>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-xl p-3">
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Baked-In Scenes</div>
              <div className="text-xs font-bold text-cyan-300 mt-0.5">
                {effectiveTotal > 0 ? `${queuedCount} of ${effectiveTotal} Scenes` : '2 Demo Scenes (generate first!)'}
              </div>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-xl p-3">
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Keyframes &amp; Audio</div>
              <div className="text-xs font-bold text-emerald-300 mt-0.5 flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <ImageIcon size={12} />
                  {keyframeCount > 0 ? `${keyframeCount} img` : 'T2V'}
                </span>
                <span className="text-gray-600">•</span>
                <span className={`inline-flex items-center gap-1 ${hasAudioTrack ? 'text-pink-300' : 'text-gray-400'}`}>
                  <Music size={12} />
                  {hasAudioTrack ? 'Song Ready' : 'No Song'}
                </span>
              </div>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-xl p-3">
              <div className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Selected Engine</div>
              <div className="text-xs font-bold text-amber-300 truncate mt-0.5">{selectedMeta.shortName}</div>
            </div>
          </div>

          {/* Step 1: Engine Picker */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                <Cpu size={14} /> 1. Choose Default Video Engine (All 7 Are Included Inside the Notebook!)
              </h4>
              <span className="text-[11px] text-gray-400">You can switch engines anytime in Cell 3</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {KAGGLE_VIDEO_ENGINES.map((eng) => {
                const isSelected = eng.id === selectedEngine;
                return (
                  <button
                    key={eng.id}
                    type="button"
                    onClick={() => setSelectedEngine(eng.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-cyan-950/40 border-cyan-400 ring-1 ring-cyan-400/50 shadow-lg shadow-cyan-950/40'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-xs sm:text-sm text-white flex items-center gap-1.5">
                        {isSelected && <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />}
                        <span>{eng.name}</span>
                      </div>
                      <span
                        className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                          BADGE_STYLES[eng.badgeColor] || BADGE_STYLES.cyan
                        }`}
                      >
                        {eng.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed">{eng.description}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-mono text-gray-300">
                      <span className="bg-black/50 px-1.5 py-0.5 rounded border border-white/10">{eng.params}</span>
                      <span className="bg-black/50 px-1.5 py-0.5 rounded border border-white/10 text-emerald-300">
                        ⚡ {eng.speedEstimate}
                      </span>
                      <span className="bg-black/50 px-1.5 py-0.5 rounded border border-white/10 text-cyan-300">
                        {eng.supportsT2V && eng.supportsI2V
                          ? 'T2V + I2V'
                          : eng.supportsI2V
                          ? 'Image-to-Video'
                          : 'Text-to-Video'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Render Controls */}
          <div className="bg-black/35 border border-white/10 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <Sliders size={14} /> 2. Notebook Render Presets
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Quality / Speed</label>
                <select
                  value={qualityPreset}
                  onChange={(e) => setQualityPreset(e.target.value as KaggleQualityPreset)}
                  className="w-full bg-[#181820] border border-white/15 rounded-lg px-2.5 py-2 text-xs text-white outline-none focus:border-cyan-400"
                >
                  <option value="fast_draft">⚡ Fast Draft (2x-3x faster)</option>
                  <option value="balanced">🎬 Balanced (T4 Sweet Spot)</option>
                  <option value="cinematic">✨ Cinematic (Higher Res/Steps)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Generation Mode</label>
                <select
                  value={generationMode}
                  onChange={(e) => setGenerationMode(e.target.value as KaggleGenerationMode)}
                  className="w-full bg-[#181820] border border-white/15 rounded-lg px-2.5 py-2 text-xs text-white outline-none focus:border-cyan-400"
                >
                  <option value="auto">🤖 Auto (I2V if keyframes uploaded)</option>
                  <option value="t2v">✍️ Text-to-Video Only</option>
                  <option value="i2v">🖼️ Image-to-Video (LTX / SVD-XT)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Prompt Track</label>
                <select
                  value={promptSource}
                  onChange={(e) => setPromptSource(e.target.value as KagglePromptSource)}
                  className="w-full bg-[#181820] border border-white/15 rounded-lg px-2.5 py-2 text-xs text-white outline-none focus:border-cyan-400"
                >
                  <option value="video">🎥 Video Motion Prompt</option>
                  <option value="sora">🎞️ Sora / Veo Cinema Prompt</option>
                  <option value="image">📸 Master Image Prompt</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                  Scene Range (0 = All)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, effectiveTotal)}
                    value={startScene}
                    onChange={(e) => setStartScene(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full bg-[#181820] border border-white/15 rounded-lg px-2 py-2 text-xs text-white text-center outline-none focus:border-cyan-400"
                    title="Start Scene"
                  />
                  <span className="text-gray-500 text-xs">to</span>
                  <input
                    type="number"
                    min={0}
                    max={Math.max(0, effectiveTotal)}
                    value={endScene}
                    onChange={(e) => setEndScene(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full bg-[#181820] border border-white/15 rounded-lg px-2 py-2 text-xs text-white text-center outline-none focus:border-cyan-400"
                    title="End Scene (0 = render through last scene)"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={enableCrossfade}
                  onChange={(e) => setEnableCrossfade(e.target.checked)}
                  className="accent-cyan-500 rounded"
                />
                <span>Auto-stitch final Master MP4 with smooth crossfades + AudioArc scene timing</span>
              </label>
              <span className="text-[11px] text-gray-500">
                Includes checkpoint resume &amp; auto-audio muxing
              </span>
            </div>
          </div>

          {/* Step 3: 4-Step Kaggle Launch Guide */}
          <div className="bg-gradient-to-br from-emerald-950/30 via-black/40 to-cyan-950/30 border border-emerald-500/25 rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <Zap size={14} /> 3. How to Run on Kaggle&apos;s Free Super Machines
              </h4>
              <button
                type="button"
                onClick={handleCopyGuide}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 flex items-center gap-1 transition-colors"
              >
                {copiedSteps ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedSteps ? 'Copied!' : 'Copy Steps'}</span>
              </button>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-300 list-decimal list-inside">
              <li className="bg-black/40 rounded-lg p-2.5 border border-white/5">
                Click <strong className="text-cyan-300">Download Kaggle Notebook (.ipynb)</strong> below — all your scenes &amp; prompts are already embedded inside!
              </li>
              <li className="bg-black/40 rounded-lg p-2.5 border border-white/5">
                Open <strong className="text-white">kaggle.com/code</strong> → <strong className="text-white">New Notebook</strong> → <strong className="text-white">File → Import Notebook</strong> and upload your <code className="text-cyan-300">.ipynb</code>.
              </li>
              <li className="bg-black/40 rounded-lg p-2.5 border border-white/5">
                In Kaggle&apos;s right sidebar: set <strong className="text-emerald-300">Accelerator → GPU T4 x2</strong> (or P100) and toggle <strong className="text-emerald-300">Internet → ON</strong>.
              </li>
              <li className="bg-black/40 rounded-lg p-2.5 border border-white/5">
                <em>(Optional)</em> Upload your <strong className="text-yellow-300">Project ZIP</strong> &amp; <strong className="text-pink-300">.mp3/.wav song</strong> via <strong>+ Add Input</strong> for keyframe I2V &amp; audio muxing — then click <strong className="text-white">▶ Run All</strong>!
              </li>
            </ol>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-white/10 bg-black/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-gray-400 flex-wrap">
            <Layers size={14} className="text-cyan-400 shrink-0" />
            <span>Next step — cut &amp; finish your Kaggle MP4s in:</span>
            <a
              href="https://lordgriefo.github.io/strangelet-stitch/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-0.5 rounded bg-purple-500/20 hover:bg-purple-500/35 text-purple-200 border border-purple-400/40 font-bold inline-flex items-center gap-1 transition-colors"
            >
              <span>🪡 Strangelet Stitch</span>
              <ExternalLink size={10} />
            </a>
            <a
              href="https://lordgriefo.github.io/Interzone-Drive-In/?tab=editor"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-0.5 rounded bg-cyan-500/20 hover:bg-cyan-500/35 text-cyan-200 border border-cyan-400/40 font-bold inline-flex items-center gap-1 transition-colors"
            >
              <span>🎞️ KinetiCUT</span>
              <ExternalLink size={10} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={() =>
                onDownloadKagglePack({
                  engine: selectedEngine,
                  qualityPreset,
                  generationMode,
                  promptSource,
                  startScene,
                  endScene,
                  enableCrossfade,
                })
              }
              className="px-3.5 py-2 bg-yellow-500/15 hover:bg-yellow-500/25 text-yellow-200 border border-yellow-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Download dedicated Kaggle Render Pack ZIP containing your custom .ipynb notebook, keyframes, project JSON, lyrics, and uploaded audio track"
            >
              <FileArchive size={14} />
              <span>Kaggle Render Pack (.zip)</span>
            </button>

            <a
              href="https://www.kaggle.com/code"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-cyan-200 border border-white/15 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Open Kaggle</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadNotebook}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-extrabold rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/25 transition-all"
            >
              <Download size={14} />
              <span>Download Kaggle Notebook (.ipynb)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
