import { $, create, getRect, setStyle, canUseDOM } from '@ew-color-picker/utils'
const BALL_SIZE = 12;
const BALL_DURATION = 460;

/** 从加购按钮飞向购物车图标的抛物线小球动画 */
export function flyBall(start: HTMLElement): void {
  if (!canUseDOM()) return;

  const cart = $<HTMLElement>('.shop-cart__logo');
  if (!cart) return;

  const startRect = getRect(start);
  const endRect = getRect(cart);
  if (!startRect.width || !endRect.width) return;

  const ball = create<HTMLDivElement>('div');
  ball.className = 'fly-ball';
  document.body.appendChild(ball);

  const startX = startRect.left + startRect.width / 2 - BALL_SIZE / 2;
  const startY = startRect.top + startRect.height / 2 - BALL_SIZE / 2;
  const endX = endRect.left + endRect.width / 2 - BALL_SIZE / 2;
  const endY = endRect.top + endRect.height / 2 - BALL_SIZE / 2;
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 48;

  setStyle(ball, 'transform', `translate3d(${startX}px, ${startY}px, 0)`);

  const animation = ball.animate(
    [
      { transform: `translate3d(${startX}px, ${startY}px, 0)`, offset: 0 },
      { transform: `translate3d(${midX}px, ${midY}px, 0)`, offset: 0.5 },
      { transform: `translate3d(${endX}px, ${endY}px, 0)`, offset: 1 },
    ],
    {
      duration: BALL_DURATION,
      easing: 'cubic-bezier(0.49, -0.29, 0.75, 0.41)',
    },
  );

  animation.onfinish = () => ball.remove();
  animation.oncancel = () => ball.remove();
}