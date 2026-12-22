const sampleRate = 24_000;
const duration = 16;
const crossfade = sampleRate / 2;
const volume = 0.16;
const fade = 0.038;

function makeWind(context: AudioContext) {
  const length = sampleRate * duration;
  const buffer = context.createBuffer(2, length, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  let air = 0;
  let body = 0;
  let airSide = 0;

  for (let i = 0; i < length + crossfade; i++) {
    const phase = i / length * Math.PI * 2;
    const swell = 0.64 + 0.17 * Math.sin(phase * 2);
    const sweep = Math.max(0, Math.cos(phase * 2 - 1.4)) ** 9;
    const pan = Math.sin(phase);
    // A broadband source filtered into a warm bed and two airy passes.
    air += (Math.random() * 2 - 1 - air) * (0.13 + 0.08 * sweep);
    body += (air - body) * 0.017;
    airSide += (Math.random() * 2 - 1 - airSide) * 0.13;
    const center = body * (0.92 + swell) + (air - body) * (0.16 + 0.23 * sweep);
    const stereo = (airSide * 0.09 + air * pan * 0.14) * (0.6 + 0.4 * sweep);

    if (i < length) {
      left[i] = center + stereo;
      right[i] = center - stereo;
    } else {
      // Blend the continuous tail into the start so the loop has no hard seam.
      const index = i - length;
      const mix = (1 - Math.cos(Math.PI * index / (crossfade - 1))) / 2;
      left[index] = (center + stereo) * (1 - mix) + left[index] * mix;
      right[index] = (center - stereo) * (1 - mix) + right[index] * mix;
    }
  }

  return buffer;
}

export function createAmbientAudio() {
  const context = new AudioContext();
  const gain = context.createGain();
  const source = context.createBufferSource();
  try {
    source.buffer = makeWind(context);
    source.loop = true;
    gain.gain.value = 0;
    source.connect(gain).connect(context.destination);
    source.start();
  } catch (error) {
    void context.close().catch(() => {});
    throw error;
  }

  let suspendTimer: number | undefined;

  function setPlaying(playing: boolean, immediately: boolean) {
    window.clearTimeout(suspendTimer);
    const time = context.currentTime;
    gain.gain.cancelScheduledValues(time);
    if (playing) {
      gain.gain.setTargetAtTime(volume, time, fade);
      return context.resume();
    }
    if (immediately || context.state !== "running") {
      gain.gain.setValueAtTime(0, time);
      return context.suspend();
    }
    gain.gain.setTargetAtTime(0, time, fade);
    suspendTimer = window.setTimeout(() => {
      gain.gain.setValueAtTime(0, context.currentTime);
      void context.suspend().catch(() => {});
    }, 200);
    return Promise.resolve();
  }

  function close() {
    window.clearTimeout(suspendTimer);
    source.stop();
    void context.close().catch(() => {});
  }

  return { setPlaying, close };
}
