// The globe as one drop-in piece: `mountGlobe(container, options)` fills `container` with the globe's canvas, its
// controls, and its messages, and returns a handle to show, hide, and remove it. This module does
// not import three.js; it loads `globe-scene.js`, and with it three.js and the maps, only when the globe is first
// shown. It reads no game state. See README.md for how to run it and how to use it in an Implementation.

const MAP_FILES = {
  day: 'earth-day.jpg',
  night: 'earth-night-lights.jpg',
  normalWater: 'earth-normal-water.webp',
  clouds: 'earth-clouds.jpg',
}

// The values each control steps through, the first being the default.
const CLOUD_LEVELS = [1, 0.5, 0] // shown in full, at half opacity, off
const CYCLE_SPEEDS = [0, 1, 2, 4, 8, 16, 32] // day and night speed, from stopped to 32 times as fast; 1× by default

// The effects of devastation that can be switched off one by one, all on to start with; `globe-scene.js` knows them
// by the same names.
export const DEVASTATION_EFFECTS = [
  { name: 'debris', label: 'Ash in orbit', about: 'Ash and embers drifting around the planet' },
  { name: 'bloom', label: 'Bloom', about: 'A glow around the fires and the red rim' },
  { name: 'sky', label: 'Dim sun', about: 'A dimmer, redder sun on the planet' },
]

const MESSAGES = {
  loading: 'Loading the globe…',
  webgl: 'The globe needs WebGL 2, which this browser does not offer.',
  maps: 'The globe could not load its maps. It tries again the next time it is shown.',
  lost: 'The globe was interrupted. It starts again the next time it is shown.',
}

const LABEL =
  'Rotating globe of the Earth built from NASA satellite imagery, with clouds, an atmosphere glow, a day and night ' +
  'side, and city lights at night'

const ICONS = {
  stop: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="0.5"/></svg>',
  start: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4L13 8z"/></svg>',
  cloud:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.6 12.5a3.1 3.1 0 0 1-.4-6.2 4.2 4.2 0 0 1 8 1.1 2.6 2.6 0 0 1-.3 5.1z"/></svg>',
  // the day and night cycle: a sun at the top left and a crescent moon at the bottom right
  cycle:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="5.2" cy="5.2" r="1.9"/>' +
    '<path d="M8.1 5.2L9.3 5.2M5.2 8.1L5.2 9.3M3.15 7.25L2.3 8.1M2.3 5.2L1.1 5.2M3.15 3.15L2.3 2.3M5.2 2.3L5.2 1.1M7.25 3.15L8.1 2.3" ' +
    'fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>' +
    '<path d="M10.33 7.34A3.6 3.6 0 1 0 14.46 11.47A3 3 0 0 1 10.33 7.34z"/></svg>',
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zm5 0h3v10H9z"/></svg>',
  slower: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7.3" width="10" height="1.4"/></svg>',
  faster:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7.3 3h1.4v4.3H13v1.4H8.7V13H7.3V8.7H3V7.3h4.3z"/></svg>',
}

function element(tag, className) {
  const node = document.createElement(tag)
  node.className = className
  return node
}

function controlButton(onClick) {
  const button = element('button', 'globe-button')
  button.type = 'button'
  button.addEventListener('click', onClick)
  return button
}

/**
 * Mounts the globe in `container`, which sets its size. Options, all optional:
 * - `mapBase`: the address of the directory that holds the four maps, relative to the page, e.g. './globe/'.
 *   Default './assets/'.
 * - `maps`: addresses of single maps, by name (`day`, `night`, `normalWater`, `clouds`), in place of `mapBase`.
 * - `background`: the opaque CSS colour behind the planet. Default '#050506'.
 * - `memory`: an object in which the globe keeps its camera and control settings; a new globe given the same object
 *   starts where the old one was.
 */
export function mountGlobe(container, options = {}) {
  const mapBase = options.mapBase ?? './assets/'
  const maps = {
    day: mapBase + MAP_FILES.day,
    night: mapBase + MAP_FILES.night,
    normalWater: mapBase + MAP_FILES.normalWater,
    clouds: mapBase + MAP_FILES.clouds,
    ...options.maps,
  }
  const background = options.background ?? '#050506'
  const memory = options.memory ?? {}
  if (memory.controls === undefined) {
    // a Player who asks for reduced motion gets a still globe until they start it
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    memory.controls = { rotating: !reduced, clouds: CLOUD_LEVELS[0], cycleSpeed: reduced ? 0 : 1 }
  }
  memory.controls.devastation ??= 0
  memory.controls.effects ??= {}
  memory.view ??= {}
  const { controls, view } = memory

  const root = element('div', 'globe')
  const status = element('p', 'globe-status')
  status.setAttribute('role', 'status')
  const hud = element('div', 'globe-hud')
  const bar = element('div', 'globe-controls')
  bar.setAttribute('role', 'group')
  bar.setAttribute('aria-label', 'Globe')

  const spinButton = controlButton(() => {
    controls.rotating = !controls.rotating
    showControls()
  })
  const cloudsButton = controlButton(() => {
    controls.clouds = CLOUD_LEVELS[(CLOUD_LEVELS.indexOf(controls.clouds) + 1) % CLOUD_LEVELS.length]
    showControls()
  })
  // the day and night speed: a slower and a faster button around the speed it is at, wrapping from 32× to 0× and back
  // pressing − or + while paused also resumes
  const stepCycle = (step) => {
    const at = CYCLE_SPEEDS.indexOf(controls.cycleSpeed)
    controls.cycleSpeed = CYCLE_SPEEDS[(at + step + CYCLE_SPEEDS.length) % CYCLE_SPEEDS.length]
    controls.cyclePaused = false
    showControls()
  }
  const slowerButton = controlButton(() => stepCycle(-1))
  slowerButton.innerHTML = ICONS.slower
  const fasterButton = controlButton(() => stepCycle(1))
  fasterButton.innerHTML = ICONS.faster
  // the speed itself pauses the day and night cycle at any speed, keeping that speed to resume at
  const cycleSpeed = controlButton(() => {
    controls.cyclePaused = !controls.cyclePaused
    showControls()
  })
  cycleSpeed.classList.add('globe-readout')
  const cycleGroup = element('div', 'globe-stepper')
  cycleGroup.append(slowerButton, cycleSpeed, fasterButton)
  bar.append(spinButton, cloudsButton, cycleGroup)
  hud.append(bar)

  function showControls() {
    spinButton.innerHTML = controls.rotating ? ICONS.stop : ICONS.start
    spinButton.title = controls.rotating ? 'Stop rotation' : 'Start rotation'
    spinButton.setAttribute('aria-label', spinButton.title)
    spinButton.setAttribute('aria-pressed', String(controls.rotating))

    const clouds = { 1: 'Full', 0.5: 'Half', 0: 'Off' }[controls.clouds]
    cloudsButton.innerHTML = `${ICONS.cloud}<span>${clouds}</span>`
    cloudsButton.title = `Clouds: ${clouds.toLowerCase()}`
    cloudsButton.setAttribute('aria-label', cloudsButton.title)

    const speed = `${controls.cycleSpeed}×`
    const paused = controls.cyclePaused === true
    cycleSpeed.innerHTML = `${paused ? ICONS.pause : ICONS.cycle}<span>${speed}</span>`
    const state = paused ? `paused at ${speed}` : controls.cycleSpeed === 0 ? 'stopped' : `${speed} speed`
    cycleSpeed.title = `${paused ? 'Resume' : 'Pause'} day and night; now ${state}`
    cycleSpeed.setAttribute('aria-label', cycleSpeed.title)
    cycleSpeed.setAttribute('aria-pressed', String(paused))
    const at = CYCLE_SPEEDS.indexOf(controls.cycleSpeed)
    const last = CYCLE_SPEEDS.length - 1
    slowerButton.title =
      at === 1 ? 'Stop day and night' : at === 0 ? `Day and night at ${CYCLE_SPEEDS[last]}×` : 'Slower day and night'
    slowerButton.setAttribute('aria-label', `${slowerButton.title}; now ${state}`)
    fasterButton.title = at === last ? 'Stop day and night' : at === 0 ? 'Start day and night' : 'Faster day and night'
    fasterButton.setAttribute('aria-label', `${fasterButton.title}; now ${state}`)
  }
  showControls()

  let canvas = null
  function newCanvas() {
    // a canvas whose graphics context was lost cannot be drawn on again, so every start gets a new one
    const fresh = element('canvas', 'globe-canvas')
    fresh.setAttribute('role', 'img')
    fresh.setAttribute('aria-label', LABEL)
    if (canvas) canvas.replaceWith(fresh)
    else root.prepend(fresh)
    canvas = fresh
  }
  newCanvas()
  root.append(status, hud)
  container.append(root)

  // idle, loading, shown, webgl (no WebGL 2), maps (a map failed), lost (graphics context lost), or removed
  let state = 'idle'
  let scene = null
  let attempt = 0
  let shown = true
  let pageVisible = document.visibilityState !== 'hidden'
  const inView = () => shown && pageVisible

  function update() {
    const message = MESSAGES[state]
    status.hidden = message === undefined
    status.textContent = message ?? ''
    hud.hidden = !inView()
    bar.hidden = state !== 'shown'
    if (scene) scene.setRunning(inView())
    if (state === 'idle' && inView()) start()
  }

  async function start() {
    state = 'loading'
    const mine = ++attempt
    update()
    try {
      const { createScene } = await import('./globe-scene.js')
      const created = await createScene({
        canvas,
        maps,
        background,
        controls,
        view,
        onContextLost: () => {
          scene?.dispose()
          scene = null
          state = 'lost'
          update()
        },
      })
      if (state === 'removed' || mine !== attempt) {
        created.dispose()
        return
      }
      scene = created
      state = 'shown'
      update()
    } catch (error) {
      if (state === 'removed' || mine !== attempt) return
      console.error(error)
      state = error?.reason === 'webgl' ? 'webgl' : 'maps'
      update()
    }
  }

  // Showing the globe again after a failed map or a lost graphics context is the retry.
  function cameIntoView() {
    if (state === 'maps' || state === 'lost') {
      newCanvas()
      state = 'idle'
    }
  }

  const onVisibility = () => {
    const was = inView()
    pageVisible = document.visibilityState !== 'hidden'
    if (!was && inView()) cameIntoView()
    update()
  }
  document.addEventListener('visibilitychange', onVisibility)

  update()

  return {
    // false while something covers the globe, e.g. a panel opened over it; it then stops drawing
    setVisible(visible) {
      if (state === 'removed') return
      const was = inView()
      shown = visible
      if (!was && inView()) cameIntoView()
      update()
    },
    // how wrecked the planet looks, from 0, as it is, to 1: smoke, a fouled sky, scorched land, blackouts, and fires
    setDevastation(level) {
      controls.devastation = Math.max(0, Math.min(1, Number(level) || 0))
    },
    // switches effects of devastation off or back on, by the names of `DEVASTATION_EFFECTS`, e.g. { bloom: false };
    // an effect not named stays as it is
    setDevastationEffects(effects) {
      for (const { name } of DEVASTATION_EFFECTS) {
        if (typeof effects?.[name] === 'boolean') controls.effects[name] = effects[name]
      }
    },
    // releases everything the globe created and removes it from `container`
    dispose() {
      if (state === 'removed') return
      state = 'removed'
      scene?.dispose()
      scene = null
      document.removeEventListener('visibilitychange', onVisibility)
      root.remove()
    },
  }
}
