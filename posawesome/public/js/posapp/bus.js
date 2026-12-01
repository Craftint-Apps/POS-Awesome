// Global event bus with the Vue 2 $on/$off/$once/$emit interface.
const handlers = new Map();

export const evntBus = {
  $on(event, fn) {
    if (!handlers.has(event)) handlers.set(event, new Set());
    handlers.get(event).add(fn);
  },
  $off(event, fn) {
    if (!event) return handlers.clear();
    if (!fn) return handlers.delete(event);
    handlers.get(event)?.delete(fn);
  },
  $once(event, fn) {
    const wrapper = (...args) => {
      this.$off(event, wrapper);
      fn(...args);
    };
    this.$on(event, wrapper);
  },
  $emit(event, ...args) {
    [...(handlers.get(event) || [])].forEach((fn) => fn(...args));
  },
};
