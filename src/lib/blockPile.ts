import { Bodies, Body, Composite, Constraint, Engine, Query, Sleeping, type Vector } from 'matter-js';

const STEP = 1000 / 60;
const WALL = 400;
const MAX_SPEED = 28;
/** Pointer travel, in pixels, that turns a click into a drag. */
const DRAG_THRESHOLD = 6;

export interface BlockPile {
  /** Lifts every block and lets the pile fall again. */
  drop: () => void;
  destroy: () => void;
}

interface Options {
  /** When false, the blocks start already settled. They can still be dragged. */
  animateEntry: boolean;
}

/**
 * Gives physics to a set of absolutely positioned elements inside a container.
 * The elements stay in the DOM, so text remains sharp and follows the theme.
 */
export function createBlockPile(container: HTMLElement, elements: HTMLElement[], options: Options): BlockPile {
  const engine = Engine.create({ enableSleeping: true });
  let width = container.clientWidth;
  let height = container.clientHeight;
  let walls: Body[] = [];
  let drag: { constraint: Constraint; pointerId: number; start: Vector } | null = null;
  let dragged = false;
  let frame = 0;
  let previous = 0;
  let pending = 0;
  let visible = true;

  const blocks = elements.map((element) => {
    const [w, h] = [element.offsetWidth, element.offsetHeight];
    const body = Bodies.rectangle(0, 0, w, h, {
      chamfer: { radius: Math.min(12, h / 4) },
      restitution: 0.25,
      friction: 0.5,
      density: 0.002,
    });
    return { element, body, w, h };
  });
  const bodies = blocks.map((block) => block.body);
  Composite.add(engine.world, bodies);

  const buildWalls = () => {
    Composite.remove(engine.world, walls);
    const wall = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, { isStatic: true });
    const tall = height * 8;
    walls = [
      wall(width / 2, height + WALL / 2, width + WALL * 2, WALL),
      wall(-WALL / 2, height - tall / 2, WALL, tall),
      wall(width + WALL / 2, height - tall / 2, WALL, tall),
    ];
    Composite.add(engine.world, walls);
  };

  const placeAbove = () => {
    let y = -30;
    blocks.forEach(({ body, w, h }, index) => {
      const room = Math.max(0, width - w - 16);
      // Spreads the blocks across the panel without depending on randomness.
      const x = 8 + w / 2 + room * ((index * 0.618) % 1);
      Sleeping.set(body, false);
      Body.setPosition(body, { x, y });
      Body.setAngle(body, ((index % 5) - 2) * 0.14);
      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
      y -= h + 14;
    });
  };

  const step = () => {
    for (const { body, w, h } of blocks) {
      if (body.speed > MAX_SPEED) {
        const scale = MAX_SPEED / body.speed;
        Body.setVelocity(body, { x: body.velocity.x * scale, y: body.velocity.y * scale });
      }
      const { x, y } = body.position;
      if (x < 0 || x > width || y > height) {
        Body.setPosition(body, {
          x: Math.min(Math.max(x, w / 2), width - w / 2),
          y: Math.min(y, height - h / 2),
        });
      }
    }
    Engine.update(engine, STEP);
  };

  const render = () => {
    for (const { element, body, w, h } of blocks) {
      const { x, y } = body.position;
      element.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px) rotate(${body.angle}rad)`;
      element.style.visibility = 'visible';
    }
  };

  const tick = (now: number) => {
    pending = Math.min(pending + now - previous, STEP * 4);
    previous = now;
    while (pending >= STEP) {
      step();
      pending -= STEP;
    }
    render();
    const settled = !drag && bodies.every((body) => body.isSleeping);
    frame = visible && !settled ? requestAnimationFrame(tick) : 0;
  };

  const run = () => {
    if (frame || !visible) return;
    previous = performance.now();
    pending = 0;
    frame = requestAnimationFrame(tick);
  };

  const settle = () => {
    for (let i = 0; i < 900; i += 1) step();
    render();
  };

  const pointIn = (event: { clientX: number; clientY: number }): Vector => {
    const box = container.getBoundingClientRect();
    return {
      x: Math.min(Math.max(event.clientX - box.left - container.clientLeft, 0), width),
      y: Math.min(Math.max(event.clientY - box.top - container.clientTop, 0), height),
    };
  };

  const onPointerDown = (event: PointerEvent) => {
    if (drag || event.button !== 0) return;
    dragged = false;
    const point = pointIn(event);
    const body = Query.point(bodies, point)[0];
    if (!body) return;
    bodies.forEach((other) => Sleeping.set(other, false));
    const constraint = Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
      length: 0,
      stiffness: 0.15,
      damping: 0.1,
    });
    Composite.add(engine.world, constraint);
    drag = { constraint, pointerId: event.pointerId, start: point };
    run();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (drag?.pointerId !== event.pointerId) return;
    const point = pointIn(event);
    drag.constraint.pointA = point;
    if (!dragged && Math.hypot(point.x - drag.start.x, point.y - drag.start.y) > DRAG_THRESHOLD) {
      dragged = true;
      container.dataset.dragging = '';
    }
    if (drag.constraint.bodyB) Sleeping.set(drag.constraint.bodyB, false);
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (drag?.pointerId !== event.pointerId) return;
    Composite.remove(engine.world, drag.constraint);
    drag = null;
    delete container.dataset.dragging;
  };

  // Releasing a dragged block must not count as a click on it. Keyboard clicks have no detail.
  const onClick = (event: MouseEvent) => {
    if (dragged && event.detail > 0) event.stopPropagation();
    dragged = false;
  };

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('click', onClick, { capture: true });
  // On the window, so that a drag continues outside the panel.
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerEnd);
  window.addEventListener('pointercancel', onPointerEnd);

  const resizeObserver = new ResizeObserver(() => {
    if (container.clientWidth === width && container.clientHeight === height) return;
    width = container.clientWidth;
    height = container.clientHeight;
    buildWalls();
    placeAbove();
    settle();
  });
  resizeObserver.observe(container);

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) run();
  });
  visibilityObserver.observe(container);

  buildWalls();
  placeAbove();
  if (options.animateEntry) run();
  else settle();

  return {
    drop: () => {
      placeAbove();
      if (options.animateEntry) run();
      else settle();
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('click', onClick, { capture: true });
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
      delete container.dataset.dragging;
      Engine.clear(engine);
    },
  };
}
