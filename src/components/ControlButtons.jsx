import React from 'react';

/**
 * ControlButtons Component
 * Displays action buttons with dynamic enabling/disabling based on state
 * @param {Object} buttons - Button configuration
 * @param {Array} buttons.primary - Primary action buttons
 * @param {Array} buttons.secondary - Secondary action buttons
 */
export const ControlButtons = ({ buttons }) => {
  // Separate buttons into primary and secondary
  const primaryButtons = buttons.filter((btn) => btn.variant !== 'secondary');
  const secondaryButtons = buttons.filter((btn) => btn.variant === 'secondary');

  const getButtonColor = (variant, isDisabled) => {
    if (isDisabled) {
      return 'bg-gray-600/30 text-gray-500 cursor-not-allowed border-gray-600/30';
    }

    switch (variant) {
      case 'success':
        return 'bg-green-500/20 hover:bg-green-500/30 text-green-400 hover:text-green-300 border-green-500/50 hover:border-green-400 hover:shadow-lg hover:shadow-green-500/30';
      case 'danger':
        return 'bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 border-red-500/50 hover:border-red-400 hover:shadow-lg hover:shadow-red-500/30';
      case 'warning':
        return 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 hover:text-yellow-300 border-yellow-500/50 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-500/30';
      case 'secondary':
        return 'bg-gray-600/20 hover:bg-gray-600/30 text-gray-300 hover:text-gray-200 border-gray-600/50 hover:border-gray-400 hover:shadow-lg hover:shadow-gray-500/20';
      default:
        return 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 hover:text-blue-300 border-blue-500/50 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30';
    }
  };

  const renderButtonGroup = (buttonArray) => {
    return (
      <div className="flex flex-wrap gap-3 md:gap-4 lg:gap-6 justify-center">
        {buttonArray.map((btn) => (
          <button
            key={btn.id}
            onClick={btn.onClick}
            disabled={btn.disabled}
            className={`
              px-6 md:px-8 lg:px-10 xl:px-12 py-3 md:py-4 lg:py-5 xl:py-6 rounded-xl lg:rounded-2xl font-semibold text-sm md:text-base lg:text-lg
              border-2 backdrop-blur-sm transition-all duration-200
              active:scale-95 disabled:active:scale-100
              ${getButtonColor(btn.variant, btn.disabled)}
              ${btn.disabled ? '' : 'transform hover:scale-105'}
            `}
            title={btn.disabled ? btn.disabledReason || 'Button disabled' : btn.label}
          >
            {btn.icon && <span className="mr-2 text-lg lg:text-2xl">{btn.icon}</span>}
            {btn.label}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Primary buttons */}
      {primaryButtons.length > 0 && renderButtonGroup(primaryButtons)}

      {/* Secondary buttons */}
      {secondaryButtons.length > 0 && (
        <div className="mt-2">{renderButtonGroup(secondaryButtons)}</div>
      )}
    </div>
  );
};

export default ControlButtons;
