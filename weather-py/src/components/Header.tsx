import { useEffect, useRef, useState } from 'react';
import { GearIcon, PartlyCloudyIcon } from './WeatherIcons';

interface HeaderProps {
  tempUnit: 'C' | 'F';
  windUnit: 'km/h' | 'mph';
  onTempUnitChange: (unit: 'C' | 'F') => void;
  onWindUnitChange: (unit: 'km/h' | 'mph') => void;
}

export function Header({
  tempUnit,
  windUnit,
  onTempUnitChange,
  onWindUnitChange,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <header className="top-bar">
      <div className="brand">
        <PartlyCloudyIcon className="brand-icon" />
        <span className="brand-text">
          <span className="brand-weather">Weather</span>
          <span className="brand-app">App</span>
        </span>
      </div>

      <div className="settings-wrapper" ref={menuRef}>
        <button
          type="button"
          className={`icon-btn${open ? ' icon-btn--active' : ''}`}
          aria-label="Open settings"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <GearIcon className="gear-icon" />
        </button>

        {open && (
          <div className="settings-popover" role="dialog" aria-label="Display settings">
            <div className="settings-row">
              <span className="settings-label">Temperature</span>
              <div className="segmented-control">
                <button
                  type="button"
                  className={tempUnit === 'C' ? 'is-active' : ''}
                  onClick={() => onTempUnitChange('C')}
                >
                  °C
                </button>
                <button
                  type="button"
                  className={tempUnit === 'F' ? 'is-active' : ''}
                  onClick={() => onTempUnitChange('F')}
                >
                  °F
                </button>
              </div>
            </div>

            <div className="settings-row">
              <span className="settings-label">Wind Speed</span>
              <div className="segmented-control">
                <button
                  type="button"
                  className={windUnit === 'km/h' ? 'is-active' : ''}
                  onClick={() => onWindUnitChange('km/h')}
                >
                  km/h
                </button>
                <button
                  type="button"
                  className={windUnit === 'mph' ? 'is-active' : ''}
                  onClick={() => onWindUnitChange('mph')}
                >
                  mph
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
