import React, { useState } from 'react';
import styles from './Dice.module.css';

interface DiceProps {
  value: number | null;
  disabled: boolean;
  onRoll: () => void;
}

const DOT_POSITIONS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[25, 25], [75, 75]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[25, 25], [75, 25], [25, 75], [75, 75]],
  5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
  6: [[25, 20], [75, 20], [25, 50], [75, 50], [25, 80], [75, 80]],
};

const Dice: React.FC<DiceProps> = ({ value, disabled, onRoll }) => {
  const [rolling, setRolling] = useState(false);

  const handleClick = () => {
    if (disabled || rolling) return;
    setRolling(true);
    setTimeout(() => {
      setRolling(false);
      onRoll();
    }, 600);
  };

  const displayValue = value ?? 1;
  const dots = DOT_POSITIONS[displayValue] || [];

  return (
    <div
      className={`${styles.dice} ${rolling ? styles.rolling : ''} ${disabled ? styles.disabled : ''}`}
      onClick={handleClick}
      role="button"
      aria-label={value ? `Dice shows ${value}, click to roll` : 'Click to roll dice'}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.face}>
        {dots.map(([cx, cy], i) => (
          <div
            key={i}
            className={styles.dot}
            style={{
              left: `${cx}%`,
              top: `${cy}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
      {!value && !rolling && (
        <div className={styles.hint}>TAP</div>
      )}
    </div>
  );
};

export default Dice;
