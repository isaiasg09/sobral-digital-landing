import { cubicBezier } from 'motion/react';

// Curvas das cenas presas à rolagem (padrões do review-animations).
export const moverNaTela = cubicBezier(0.77, 0, 0.175, 1); // algo que anda dentro da tela: sai e chega devagar
export const entrar = cubicBezier(0.23, 1, 0.32, 1); // entradas: sai rápido, assenta devagar
export const passeio = cubicBezier(0.65, 0, 0.35, 1); // rolagem automática longa (interruptor): começa e termina suave
