import { reproxy, subscribeToUpdateWithImmediate } from "./reproxy.js";

const COUNTER_ID = "counter"
const LIST_ID = "list"

const state = reproxy({ counter: 0 })
const list = reproxy({ items: [] })


export function upCounter() {
  state.counter += 1
}

export function addItem() {
  list.items.push("New Item")
}

window.upCounter = upCounter
window.addItem = addItem

// Some boilerplate, there should be way to reuse & unbind it of id via WebComponents
document.addEventListener("DOMContentLoaded", () => {
  subscribeToUpdateWithImmediate(() => {
    const counterEl = document.getElementById(COUNTER_ID)
    const counter =  state.counter

    if (counterEl) {
      counterEl.innerHTML = counter
    }
  })

  subscribeToUpdateWithImmediate(() => {
    const listEl = document.getElementById(LIST_ID)
    const items = list.items

    if (listEl) {
      listEl.innerHTML = ""

      items.forEach((item) => {
        const newChild = document.createElement("div")
        newChild.innerHTML = item
        listEl.append(newChild)
      })
    }
  })
})