export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const pad = (n: number) => String(n).padStart(2, '0');