/**
 * Google Translate (and other in-page translators) rewrite text nodes in the
 * live DOM, e.g. wrapping a text node in <font> tags. When Vue's reactivity
 * later tries to patch/remove the original node it can no longer find it and
 * throws a NotFoundError from removeChild/insertBefore, which crashes the
 * whole app (menus stop opening, buttons stop responding, etc).
 *
 * This patches both methods to fail gracefully instead of throwing when the
 * node has already been moved out from under Vue, so translation no longer
 * breaks the site's interactivity.
 */
export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined' || typeof Node === 'undefined') return

  const originalRemoveChild = Node.prototype.removeChild
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      return child
    }
    return originalRemoveChild.call(this, child) as T
  }

  const originalInsertBefore = Node.prototype.insertBefore
  Node.prototype.insertBefore = function <T extends Node>(
    this: Node,
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T
  }
})
