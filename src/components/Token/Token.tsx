import React from 'react';
import { PlayerColor } from '../../engine/types';
import { COLOR_HEX } from '../../engine/constants';
import styles from './Token.module.css';

interface TokenProps {
  color: PlayerColor;
  label: string;
  isLegal: boolean;
  isAnimating?: boolean;
  onClick?: () => void;
  size?: number;
}

const Token: React.FC<TokenProps> = ({ color, label, isLegal, isAnimating, onClick, size = 28 }) => {
  return (
    <div
      className={`${styles.token} ${isLegal ? styles.legal : ''} ${isAnimating ? styles.animating : ''}`}
      style={{
        backgroundColor: COLOR_HEX[color],
        width: size,
        height: size,
        fontSize: size * 0.35,
        cursor: isLegal ? 'pointer' : 'default',
      }}
      onClick={isLegal ? onClick : undefined}
      role={isLegal ? 'button' : undefined}
      aria-label={isLegal ? `Move ${color} token ${label}` : undefined}
    >
      {label}
    </div>
  );
};

export default Token;
