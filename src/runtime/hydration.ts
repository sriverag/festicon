/**
 * React compares server-rendered HTML with what it would draw itself. When it
 * finds something extra, such as our drawing inside an icon, it throws that
 * part of the page away and starts again, and whatever was typed there is lost.
 *
 * It does this one <Suspense> boundary at a time (in Next.js every `loading.js`
 * makes one), often long after the rest of the page has come to life, and it
 * doesn't say when it is done with a part. It leaves marks, though: a key on
 * every node it has taken over, and comments around each boundary.
 */

/** React's own record of a node: what we read of it. The same in React 18 and 19. */
interface Fiber {
  flags?: number;
  return?: Fiber | null;
  /** React keeps two of each: what is on the page, and what it is working on. */
  alternate?: Fiber | null;
  /** Of a boundary: `dehydrated` while it is as the server sent it. Of a root: `isDehydrated`. */
  memoizedState?: { dehydrated?: unknown; isDehydrated?: boolean } | null;
  /** Of the topmost one: the root. */
  stateNode?: { current?: Fiber } | null;
}

/** Astro brings its islands to life one by one, some only when they scroll into view. It takes this mark off when it has. */
export const WAITING_ISLAND = 'astro-island[ssr]';

/** `<!--$-->` opens a boundary and `<!--/$-->` closes it. */
const OPENS = /^(?:\$[?!~]?|&)$/;
const CLOSES = /^\/[$&]$/;
/** A part that has been streamed in but isn't in its place yet: `<div hidden id="S:0">`. */
const ARRIVED = /S:[\da-f]+$/;
/** Set on what is in a boundary from when React starts to compare it with the page until all of it is done. */
const HYDRATING = 4096;

function fiberOf(node: Node): Fiber | undefined {
  for (const key of Object.keys(node)) {
    if (/^__react(?:Fiber|Container)\$/.test(key)) return (node as unknown as Record<string, Fiber>)[key];
  }
  return undefined;
}

/**
 * React gives a node its key when it gets there. The rest of that part can take a lot longer: it makes way
 * for clicks, and waits for code that is still on its way. Until it is done, it can start over.
 */
function inProgress(fiber: Fiber): boolean {
  for (let f = fiber; ; f = f.return) {
    // A page can have several roots, and React gets to each in its own time.
    if (!f.return) return !!f.stateNode?.current?.memoizedState?.isDehydrated;
    const { memoizedState, alternate } = f.return;
    if ((f.flags ?? 0) & HYDRATING && (memoizedState?.dehydrated || alternate?.memoizedState?.dehydrated)) return true;
  }
}

/**
 * One look at the page. The function it returns says of an icon whether React
 * has yet to compare it with what it would draw, so it has to be left as it is.
 */
export function lookForHydration(): (el: Element) => boolean {
  const looked = new Set<Node>();
  const waiting = new Set<Node>();
  const look = (parent: Node) => {
    looked.add(parent);
    let open = 0;
    for (let node = parent.firstChild; node; node = node.nextSibling) {
      if (node.nodeType !== 8) {
        if (open > 0) waiting.add(node);
      } else if (OPENS.test((node as Comment).data)) open++;
      else if (CLOSES.test((node as Comment).data)) open--;
    }
  };
  return (el) => {
    let inside = false;
    for (let node: Node | null = el; node; node = node.parentNode) {
      const fiber = fiberOf(node);
      if (fiber) return inside || inProgress(fiber);
      if (node.parentNode && !looked.has(node.parentNode)) look(node.parentNode);
      inside ||= waiting.has(node) || ARRIVED.test((node as Element).id ?? '');
    }
    return false; // No React around it.
  };
}
