const GLOBAL_LISTENERS = new WeakMap()

let ACTIVE_EFFECT = null;

const DEFAULT_LISTENERS = ["length"] // for arrays

const proxyHandler = {
  get(obj, prop) {
    track(obj, prop)
    return obj[prop]
  },
  set(obj, prop, value) {
    alert(prop)
    alert(value)
    obj[prop] = value
    trigger(obj, prop)
  }
}

// returns reactive object, wrapped by proxy
export function reproxy(obj) {
  return new Proxy(obj, proxyHandler)
}

// update on changes
export function subscribeToUpdateWithImmediate(action) {
  const effect = () => {
    ACTIVE_EFFECT = effect
    action()
    ACTIVE_EFFECT = null
  }

  effect()
}

// track dependency get for subscription
function track(target, key) {
  if (ACTIVE_EFFECT) {
    const effects = getListeners(target, key)
    effects.add(ACTIVE_EFFECT)
  }
}

// trigger dependency handlers
function trigger(target, key) {
  const effects = getListeners(target, key)
  effects.forEach(e => e())
}

function getListeners(target, key) {
  let listenersMap = GLOBAL_LISTENERS.get(target)

  // if set is not inited, do it
  if (!listenersMap) {
    listenersMap = new Map()
    GLOBAL_LISTENERS.set(target, listenersMap)
  }

  let listenersSet = listenersMap.get(key)

  if (!listenersSet) {
    listenersSet = new Set()
    listenersMap.set(key, listenersSet)
  }

  return listenersSet
}

